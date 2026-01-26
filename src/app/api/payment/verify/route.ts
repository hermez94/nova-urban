import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { createGatewayInstance, GatewayType } from '@/lib/payments';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            gateway,
            orderId,
            // Razorpay fields
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            // Cashfree fields
            cf_order_id,
            cf_payment_id,
        } = body;

        // Validate required fields
        if (!gateway || !orderId) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields: gateway, orderId' },
                { status: 400 }
            );
        }

        // Get the appropriate gateway instance
        const paymentGateway = createGatewayInstance(gateway as GatewayType);

        // Verify payment with the gateway
        const verificationResult = await paymentGateway.verifyPayment({
            gateway,
            orderId,
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            cf_order_id,
            cf_payment_id,
        });

        if (!verificationResult.success) {
            return NextResponse.json(
                {
                    success: false,
                    verified: false,
                    error: verificationResult.error || 'Payment verification failed',
                },
                { status: 400 }
            );
        }

        // Update or create transaction record
        const transactionId = verificationResult.transactionId || `${gateway}_${Date.now()}`;

        try {
            // Try to update existing pending transaction
            const existingTx = await prisma.transaction.findFirst({
                where: {
                    orderId,
                    gateway,
                    status: 'pending',
                },
            });

            if (existingTx) {
                await prisma.transaction.update({
                    where: { id: existingTx.id },
                    data: {
                        gatewayTxnId: transactionId,
                        status: verificationResult.verified ? 'success' : 'failed',
                        paymentMethod: verificationResult.paymentMethod,
                        updatedAt: new Date(),
                    },
                });
            } else {
                // Create new transaction record
                await prisma.transaction.create({
                    data: {
                        orderId,
                        gateway,
                        gatewayTxnId: transactionId,
                        gatewayOrderId: razorpay_order_id || cf_order_id || orderId,
                        amount: 0, // Will be updated from order
                        currency: 'INR',
                        status: verificationResult.verified ? 'success' : 'failed',
                        paymentMethod: verificationResult.paymentMethod,
                    },
                });
            }

            // Update order status if payment verified
            if (verificationResult.verified) {
                await prisma.order.update({
                    where: { id: orderId },
                    data: {
                        status: 'PROCESSING',
                        updatedAt: new Date(),
                    },
                });
            }
        } catch (dbError) {
            console.error('Failed to update transaction/order records:', dbError);
            // Don't fail the response - payment was verified
        }

        return NextResponse.json({
            success: true,
            verified: verificationResult.verified,
            transactionId,
            paymentMethod: verificationResult.paymentMethod,
            message: verificationResult.verified
                ? 'Payment verified successfully'
                : 'Payment verification failed',
        });
    } catch (error) {
        console.error('Verify payment error:', error);
        return NextResponse.json(
            {
                success: false,
                verified: false,
                error: error instanceof Error ? error.message : 'Internal server error'
            },
            { status: 500 }
        );
    }
}
