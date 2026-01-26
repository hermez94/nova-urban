import prisma from '@/lib/prisma';
import { PaymentGateway } from './types';
import { RazorpayGateway } from './razorpay';
import { CashfreeGateway } from './cashfree';

export type GatewayType = 'razorpay' | 'cashfree';

/**
 * PaymentFactory - Returns the appropriate payment gateway based on platform settings
 * 
 * Usage:
 * ```
 * const gateway = await getPaymentGateway();
 * const order = await gateway.createOrder({ ... });
 * ```
 */
export async function getPaymentGateway(): Promise<PaymentGateway> {
    try {
        // Fetch active gateway from PlatformSettings
        const settings = await prisma.platformSettings.findFirst({
            where: { key: 'payment_gateway' },
        });

        const activeGateway = (settings?.activeGateway as GatewayType) || 'razorpay';

        return createGatewayInstance(activeGateway);
    } catch (error) {
        console.error('Error fetching payment gateway settings:', error);
        // Default to Razorpay if settings fetch fails
        return new RazorpayGateway();
    }
}

/**
 * Get a specific gateway instance by name
 */
export function createGatewayInstance(gateway: GatewayType): PaymentGateway {
    switch (gateway) {
        case 'cashfree':
            return new CashfreeGateway();
        case 'razorpay':
        default:
            return new RazorpayGateway();
    }
}

/**
 * Get the currently active gateway name from settings
 */
export async function getActiveGatewayName(): Promise<GatewayType> {
    try {
        const settings = await prisma.platformSettings.findFirst({
            where: { key: 'payment_gateway' },
        });
        return (settings?.activeGateway as GatewayType) || 'razorpay';
    } catch (error) {
        console.error('Error fetching active gateway:', error);
        return 'razorpay';
    }
}

/**
 * Update the active payment gateway
 */
export async function setActiveGateway(gateway: GatewayType): Promise<boolean> {
    try {
        await prisma.platformSettings.upsert({
            where: { key: 'payment_gateway' },
            update: {
                activeGateway: gateway,
                value: gateway,
                updatedAt: new Date(),
            },
            create: {
                key: 'payment_gateway',
                value: gateway,
                activeGateway: gateway,
                description: 'Active payment gateway for checkout',
            },
        });
        return true;
    } catch (error) {
        console.error('Error updating active gateway:', error);
        return false;
    }
}
