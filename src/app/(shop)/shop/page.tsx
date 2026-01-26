import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ProductGrid from '@/components/shop/ProductGrid';

// Server Component
export default async function ShopPage() {
    // 1. Fetch Products
    const products = await prisma.product.findMany({
        include: {
            category: true,
        },
        orderBy: {
            name: 'asc'
        }
    });

    // 2. Extract unique categories from DB products + 'All'
    // Map to simplified object for the client component
    const mappedProducts = products.map(p => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.images, // Note: DB stores JSON string or direct URL. Client handles parsing.
        category: p.category.name,
        description: p.description,
        stock: p.stock,
        weight: '500g' // Default weight until added to DB
    }));

    const categories = ['All', ...Array.from(new Set(mappedProducts.map(p => p.category)))];

    return (
        <div className="bg-white min-h-screen">
            {/* Header Banner */}
            <div className="bg-[#1B4332] py-16">
                <div className="container mx-auto px-4">
                    <nav className="text-sm text-white/60 mb-4">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">Shop</span>
                    </nav>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white font-serif">Our Collection</h1>
                    <p className="text-white/60 mt-2">Premium organic dry fruits, nuts, and spices {products.length > 0 && `(${products.length} items)`}</p>
                </div>
            </div>

            {/* Client Component for Interaction */}
            <ProductGrid products={mappedProducts} categories={categories} />
        </div>
    );
}

