import prisma from '@/lib/prisma';
import { getPaymentGateway, createGatewayInstance } from '@/lib/payments';
import { IdentityService } from './IdentityService';
import { InverseInvoiceService } from './InverseInvoiceService';

export class DataMirroringEngine {
    private identityService = new IdentityService();
    private invoiceService = new InverseInvoiceService();

    async syncData(days: number = 30) {
        const results = {
            fetched: 0,
            synced: 0,
            errors: 0,
            logs: [] as string[],
        };

        try {
            // 1. Fetch payments from ALL gateways
            // We can't use getPaymentGateway() because we want BOTH, regardless of active setting.
            const razorpay = createGatewayInstance('razorpay');
            const cashfree = createGatewayInstance('cashfree');

            const [rzpPayments, cfPayments] = await Promise.all([
                razorpay.fetchCapturedPayments(days),
                cashfree.fetchCapturedPayments(days),
            ]);

            const allPayments = [...rzpPayments, ...cfPayments];
            results.fetched = allPayments.length;

            results.logs.push(`Fetched ${rzpPayments.length} from Razorpay, ${cfPayments.length} from Cashfree`);

            // 2. Process each payment
            for (const payment of allPayments) {
                try {
                    // Check if already synced
                    const exists = await prisma.transaction.findFirst({
                        where: { gatewayTxnId: payment.gatewayId },
                    });

                    if (exists) continue;

                    // 3. Ensure User Exists
                    const user = await this.identityService.ensureUserExists(payment.email, payment.contact);

                    // 4. Generate Ghost Order
                    // Convert amount from paise to rupees for invoice logic
                    const amountInRupees = payment.amount / 100;
                    const invoice = await this.invoiceService.generateInvoice(amountInRupees);

                    // 5. Create Order & Transaction
                    const order = await prisma.order.create({
                        data: {
                            userId: user.id,
                            total: amountInRupees,
                            subtotal: invoice.subtotal,
                            discount: invoice.discount,
                            status: 'DELIVERED', // Assume historical orders are delivered
                            isGhost: true,
                            createdAt: payment.createdAt, // Backdate order
                            items: {
                                create: invoice.items.map(item => ({
                                    productId: item.productId,
                                    quantity: item.quantity,
                                    price: item.price,
                                })),
                            },
                            transactions: {
                                create: {
                                    gateway: payment.gatewayId.startsWith('pay_') ? 'razorpay' : 'cashfree',
                                    gatewayTxnId: payment.gatewayId,
                                    gatewayOrderId: payment.orderId || `ghost_${payment.gatewayId}`,
                                    amount: payment.amount, // Store in paise as per Transaction schema
                                    currency: payment.currency,
                                    status: 'success',
                                    paymentMethod: payment.method || 'unknown',
                                }
                            }
                        },
                    });

                    results.synced++;
                } catch (error) {
                    results.errors++;
                    results.logs.push(`Failed to sync payment ${payment.gatewayId}: ${error instanceof Error ? error.message : 'Unknown error'}`);
                }
            }

        } catch (error) {
            results.logs.push(`Critical error in sync: ${error instanceof Error ? error.message : 'Unknown error'}`);
            throw error;
        }

        return results;
    }
}
