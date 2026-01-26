import crypto from 'crypto';
import {
    PaymentGateway,
    CreateOrderRequest,
    CreateOrderResponse,
    PaymentVerificationRequest,
    PaymentVerificationResponse,
    FetchedPayment,
} from './types';

const CASHFREE_APP_ID = process.env.CASHFREE_APP_ID || '';
const CASHFREE_SECRET = process.env.CASHFREE_SECRET || '';
const CASHFREE_ENV = process.env.NODE_ENV === 'production' ? 'production' : 'sandbox';
const CASHFREE_API_URL = CASHFREE_ENV === 'production'
    ? 'https://api.cashfree.com/pg'
    : 'https://sandbox.cashfree.com/pg';

export class CashfreeGateway implements PaymentGateway {
    name: 'cashfree' = 'cashfree';

    private getHeaders(): Record<string, string> {
        return {
            'Content-Type': 'application/json',
            'x-api-version': '2023-08-01',
            'x-client-id': CASHFREE_APP_ID,
            'x-client-secret': CASHFREE_SECRET,
        };
    }

    async createOrder(request: CreateOrderRequest): Promise<CreateOrderResponse> {
        try {
            const response = await fetch(`${CASHFREE_API_URL}/orders`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({
                    order_id: request.orderId,
                    order_amount: request.amount / 100, // Cashfree expects amount in rupees
                    order_currency: request.currency || 'INR',
                    customer_details: {
                        customer_id: request.customer.email.replace(/[^a-zA-Z0-9]/g, '_'),
                        customer_name: request.customer.name,
                        customer_email: request.customer.email,
                        customer_phone: request.customer.phone,
                    },
                    order_meta: {
                        return_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout?cf_order_id={order_id}`,
                        notify_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/webhook/cashfree`,
                    },
                    order_note: request.description || 'Nova Urban Order',
                }),
            });

            if (!response.ok) {
                const error = await response.json();
                return {
                    success: false,
                    gateway: 'cashfree',
                    gatewayOrderId: '',
                    amount: request.amount,
                    currency: request.currency || 'INR',
                    gatewayData: {},
                    error: error.message || 'Failed to create Cashfree order',
                };
            }

            const order = await response.json();

            return {
                success: true,
                gateway: 'cashfree',
                gatewayOrderId: order.cf_order_id || order.order_id,
                amount: Math.round(order.order_amount * 100), // Convert back to paise
                currency: order.order_currency,
                gatewayData: {
                    sessionId: order.payment_session_id,
                    orderId: order.order_id,
                    environment: CASHFREE_ENV,
                },
            };
        } catch (error) {
            return {
                success: false,
                gateway: 'cashfree',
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
            const orderId = request.cf_order_id || request.orderId;

            // Fetch order status from Cashfree
            const response = await fetch(`${CASHFREE_API_URL}/orders/${orderId}`, {
                headers: this.getHeaders(),
            });

            if (!response.ok) {
                return {
                    success: false,
                    verified: false,
                    error: 'Failed to fetch order status from Cashfree',
                };
            }

            const order = await response.json();

            // Fetch payment details
            const paymentsResponse = await fetch(`${CASHFREE_API_URL}/orders/${orderId}/payments`, {
                headers: this.getHeaders(),
            });

            let paymentMethod = 'unknown';
            let transactionId = '';

            if (paymentsResponse.ok) {
                const payments = await paymentsResponse.json();
                if (payments.length > 0) {
                    const payment = payments[0];
                    transactionId = payment.cf_payment_id?.toString() || '';
                    paymentMethod = payment.payment_method?.type || 'unknown';
                }
            }

            const isVerified = order.order_status === 'PAID';

            return {
                success: true,
                verified: isVerified,
                transactionId,
                paymentMethod,
                error: isVerified ? undefined : `Order status: ${order.order_status}`,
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
            // Cashfree implementation is trickier as they paginate. 
            // For now, we'll fetch recent successful payments.
            // API: GET /payments?startDate=...&endDate=...

            const endDate = new Date().toISOString().split('T')[0];
            const startDate = new Date(Date.now() - (days * 24 * 60 * 60 * 1000)).toISOString().split('T')[0];

            // Note: This endpoint might differ based on API version. Assuming standard PG API.
            const response = await fetch(`${CASHFREE_API_URL}/payments?startDate=${startDate}&endDate=${endDate}`, {
                headers: this.getHeaders(),
            });

            if (!response.ok) {
                console.error('Cashfree fetch payments failed:', await response.text());
                return [];
            }

            const data = await response.json();

            // Filter for success only
            return data.filter((p: any) => p.payment_status === 'SUCCESS').map((item: any) => ({
                gatewayId: item.cf_payment_id.toString(),
                orderId: item.order_id,
                amount: Math.round(item.order_amount * 100),
                currency: item.payment_currency,
                status: 'captured',
                email: item.customer_email || 'unknown@example.com',
                contact: item.customer_phone || '',
                createdAt: new Date(item.payment_time),
                method: item.payment_group,
            }));
        } catch (error) {
            console.error('Error fetching Cashfree payments:', error);
            return [];
        }
    }

    // Verify webhook signature
    static verifyWebhookSignature(
        payload: string,
        signature: string,
        timestamp: string
    ): boolean {
        const data = timestamp + payload;
        const expectedSignature = crypto
            .createHmac('sha256', CASHFREE_SECRET)
            .update(data)
            .digest('base64');
        return signature === expectedSignature;
    }
}
