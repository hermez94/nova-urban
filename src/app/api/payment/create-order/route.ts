import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getPaymentGateway, getActiveGatewayName } from '@/lib/payments';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { amount, orderId, customer, description } = body;

        // Validate required fields
        if (!amount || !orderId || !customer) {
            return NextResponse.json(
                { success: false, error: 'Missing required fields: amount, orderId, customer' },
                { status: 400 }
            );
        }

        if (!customer.name || !customer.email || !customer.phone) {
            return NextResponse.json(
                { success: false, error: 'Customer must have name, email, and phone' },
                { status: 400 }
            );
        }

        // Get the active payment gateway
        const gateway = await getPaymentGateway();
        const gatewayName = await getActiveGatewayName();

        // Create order using the active gateway
        const orderResponse = await gateway.createOrder({
            amount: Math.round(amount * 100), // Convert to paise
            orderId,
            customer,
            description: description || `Order ${orderId} - Nova Urban`,
            currency: 'INR',
        });

        if (!orderResponse.success) {
            return NextResponse.json(
                {
                    success: false,
                    error: orderResponse.error || 'Failed to create payment order',
                    gateway: gatewayName,
                },
                { status: 500 }
            );
        }

        // Store initial transaction record
        try {
            await prisma.transaction.create({
                data: {
                    orderId,
                    gateway: gatewayName,
                    gatewayTxnId: `pending_${orderResponse.gatewayOrderId}`,
                    gatewayOrderId: orderResponse.gatewayOrderId,
                    amount: amount,
                    currency: 'INR',
                    status: 'pending',
                },
            });
        } catch (dbError) {
            // Log but don't fail - transaction record can be created on verification
            console.error('Failed to create initial transaction record:', dbError);
        }

        return NextResponse.json({
            success: true,
            gateway: gatewayName,
            gatewayOrderId: orderResponse.gatewayOrderId,
            amount: orderResponse.amount,
            currency: orderResponse.currency,
            gatewayData: orderResponse.gatewayData,
        });
    } catch (error) {
        console.error('Create order error:', error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error'
            },
            { status: 500 }
        );
    }
}
