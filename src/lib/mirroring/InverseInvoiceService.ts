import prisma from '@/lib/prisma';

interface InvoiceResult {
    items: {
        productId: string;
        quantity: number;
        price: number;
    }[];
    subtotal: number;
    discount: number;
    total: number;
}

export class InverseInvoiceService {
    /**
     * Generates a basket of products that mathematically matches the paid amount relative to a discount.
     * Logic: Select random products such that Subtotal >= PaidAmount.
     */
    async generateInvoice(paidAmount: number): Promise<InvoiceResult> {
        // 1. Fetch available products
        const products = await prisma.product.findMany({
            where: {
                stock: { gt: 0 },
            },
            take: 50, // Pool to select from
        });

        if (products.length === 0) {
            throw new Error('No products available for ghost orders');
        }

        const selectedItems: InvoiceResult['items'] = [];
        let currentSubtotal = 0;

        // 2. Randomly select products until subtotal exceeds paid amount
        // Limit to max 5 items to keep it realistic
        const maxItems = Math.floor(Math.random() * 3) + 1; // 1-3 items

        while (currentSubtotal < paidAmount && selectedItems.length < maxItems) {
            const randomProduct = products[Math.floor(Math.random() * products.length)];

            // Check if already added? Maybe allow duplicates (qt > 1)
            selectedItems.push({
                productId: randomProduct.id,
                quantity: 1,
                price: randomProduct.price,
            });

            currentSubtotal += randomProduct.price;
        }

        // 3. If still below paid amount (rare, if products are cheap), force add expensive one or jsut accept markup
        // But algorithm says "Apply a Discount = Subtotal - PaidAmount"
        // So we NEED Subtotal >= PaidAmount.

        if (currentSubtotal < paidAmount) {
            // Find a product that bridges the gap or just multiply quantity
            const multiplier = Math.ceil(paidAmount / currentSubtotal);
            selectedItems.forEach(item => item.quantity *= multiplier);
            currentSubtotal *= multiplier;
        }

        // 4. Calculate Discount
        const discount = currentSubtotal - paidAmount;

        return {
            items: selectedItems,
            subtotal: currentSubtotal,
            discount: Number(discount.toFixed(2)),
            total: paidAmount,
        };
    }
}
