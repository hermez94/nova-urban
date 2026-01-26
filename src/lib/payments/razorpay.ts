import crypto from 'crypto';
import {
    PaymentGateway,
    CreateOrderRequest,
    CreateOrderResponse,
    PaymentVerificationRequest,
    PaymentVerificationResponse,
    FetchedPayment,
} from './types';

const RAZORPAY_KEY = process.env.RAZORPAY_KEY || '';
const RAZORPAY_SECRET = process.env.RAZORPAY_SECRET || '';
const RAZORPAY_API_URL = 'https://api.razorpay.com/v1';

export class RazorpayGateway implements PaymentGateway {
    name: 'razorpay' = 'razorpay';

    private getAuthHeader(): string {
        return 'Basic ' + Buffer.from(`${RAZORPAY_KEY}:${RAZORPAY_SECRET}`).toString('base64');
    }

    async createOrder(request: CreateOrderRequest): Promise<CreateOrderResponse> {
        try {
            const response = await fetch(`${RAZORPAY_API_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': this.getAuthHeader(),
                },
                body: JSON.stringify({
                    amount: request.amount, // Amount in paise
                    currency: request.currency || 'INR',
                    receipt: request.orderId,
                    notes: {
                        customer_name: request.customer.name,
                        customer_email: request.customer.email,
                        description: request.description || 'Nova Urban Order',
                    },
                }),
            });

            if (!response.ok) {
                const error = await response.json();
                return {
                    success: false,
                    gateway: 'razorpay',
                    gatewayOrderId: '',
                    amount: request.amount,
                    currency: request.currency || 'INR',
                    gatewayData: {},
                    error: error.error?.description || 'Failed to create Razorpay order',
                };
            }

            const order = await response.json();

            return {
                success: true,
                gateway: 'razorpay',
                gatewayOrderId: order.id,
                amount: order.amount,
                currency: order.currency,
                gatewayData: {
                    key: RAZORPAY_KEY,
                    orderId: order.id,
                },
            };
        } catch (error) {
            return {
                success: false,
                gateway: 'razorpay',
                gatewayOrderId: '',
                amount: request.amount,
                currency: request.currency || 'INR',
                gatewayData: {},
                error: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    }

    async verifyPayment(request: PaymentVerificationRequest): Promise<PaymentVerificationResponse> {
        try {
            const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = request;

            if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
                return {
                    success: false,
                    verified: false,
                    error: 'Missing required payment verification fields',
                };
            }

            // Verify signature
            const generatedSignature = crypto
                .createHmac('sha256', RAZORPAY_SECRET)
                .update(`${razorpay_order_id}|${razorpay_payment_id}`)
                .digest('hex');

            const isValid = generatedSignature === razorpay_signature;

            if (!isValid) {
                return {
                    success: false,
                    verified: false,
                    error: 'Invalid payment signature',
                };
            }

            // Fetch payment details to get payment method
            const paymentResponse = await fetch(
                `${RAZORPAY_API_URL}/payments/${razorpay_payment_id}`,
                {
                    headers: {
                        'Authorization': this.getAuthHeader(),
                    },
                }
            );

            let paymentMethod = 'unknown';
            if (paymentResponse.ok) {
                const payment = await paymentResponse.json();
                paymentMethod = payment.method || 'unknown';
            }

            return {
                success: true,
                verified: true,
                transactionId: razorpay_payment_id,
                paymentMethod,
            };
        } catch (error) {
            return {
                success: false,
                verified: false,
                error: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    }

    async fetchCapturedPayments(days: number): Promise<FetchedPayment[]> {
        try {
            const to = Math.floor(Date.now() / 1000);
            const from = to - (days * 24 * 60 * 60);

            const response = await fetch(`${RAZORPAY_API_URL}/payments?from=${from}&to=${to}&status=captured&count=100`, {
                headers: {
                    'Authorization': this.getAuthHeader(),
                },
            });

            if (!response.ok) {
                console.error('Razorpay fetch payments failed:', await response.text());
                return [];
            }

            const data = await response.json();

            return data.items.map((item: any) => ({
                gatewayId: item.id,
                orderId: item.order_id,
                amount: item.amount,
                currency: item.currency,
                status: 'captured',
                email: item.email || item.notes?.customer_email || 'unknown@example.com',
                contact: item.contact || item.notes?.customer_phone || '',
                createdAt: new Date(item.created_at * 1000),
                method: item.method,
            }));
        } catch (error) {
            console.error('Error fetching Razorpay payments:', error);
            return [];
        }
    }
}
