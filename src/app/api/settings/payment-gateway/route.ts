import { NextRequest, NextResponse } from 'next/server';
import { getActiveGatewayName, setActiveGateway, GatewayType } from '@/lib/payments';

// GET: Fetch current active payment gateway
export async function GET() {
    try {
        const activeGateway = await getActiveGatewayName();

        return NextResponse.json({
            success: true,
            gateway: activeGateway,
            availableGateways: ['razorpay', 'cashfree'],
        });
    } catch (error) {
        console.error('Error fetching payment gateway:', error);
        return NextResponse.json(
            {
                success: false,
                error: 'Failed to fetch payment gateway settings',
                gateway: 'razorpay', // Default fallback
            },
            { status: 500 }
        );
    }
}

// POST: Update active payment gateway (Admin only)
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { gateway } = body;

        // Validate gateway
        const validGateways: GatewayType[] = ['razorpay', 'cashfree'];
        if (!gateway || !validGateways.includes(gateway)) {
            return NextResponse.json(
                {
                    success: false,
                    error: `Invalid gateway. Must be one of: ${validGateways.join(', ')}`
                },
                { status: 400 }
            );
        }

        const success = await setActiveGateway(gateway as GatewayType);

        if (!success) {
            return NextResponse.json(
                { success: false, error: 'Failed to update payment gateway' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            gateway,
            message: `Payment gateway switched to ${gateway}`,
        });
    } catch (error) {
        console.error('Error updating payment gateway:', error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Internal server error'
            },
            { status: 500 }
        );
    }
}
