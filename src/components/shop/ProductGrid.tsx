'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Star, ShoppingCart, Filter, Eye } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import ProductModal from '@/components/product/ProductModal';

type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    weight: string; // Required for ProductModal
    description: string;
    stock: number;
};

type ProductGridProps = {
    products: Product[];
    categories: string[];
};

export default function ProductGrid({ products, categories }: ProductGridProps) {
    const { addToCart } = useCart();
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    // Helper to extract first image if it's a JSON string
    const getProductImage = (imageString: string) => {
        try {
            const images = JSON.parse(imageString);
            return Array.isArray(images) ? images[0] : imageString;
        } catch {
            return imageString;
        }
    };

    return (
        <div className="container mx-auto px-4 py-12">
            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${activeCategory === cat
                                ? 'bg-[#2D6A4F] text-white shadow-md'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Filter className="w-4 h-4" />
                    <span>Showing {filteredProducts.length} products</span>
                </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map(product => {
                    const imageUrl = getProductImage(product.image);
                    const weight = '500g'; // Default for now, or parse from description

                    // Adapt product for cart (cart expects specific shape)
                    const cartProduct = {
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: imageUrl,
                        category: product.category,
                        weight: weight
                    };

                    return (
                        <div key={product.id} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                            <div
                                className="relative aspect-square bg-[#FAFAFA] rounded-xl overflow-hidden mb-4 cursor-pointer"
                                onClick={() => setSelectedProduct({ ...product, image: imageUrl, weight })}
                            >
                                <Image
                                    src={imageUrl}
                                    alt={product.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#2D6A4F] border border-[#2D6A4F]/30">
                                    {product.category}
                                </div>
                                {/* Quick View Overlay */}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold text-[#1B4332]">
                                        <Eye className="w-4 h-4" /> Quick View
                                    </div>
                                </div>
                                <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); addToCart(cartProduct); }}
                                        className="w-full bg-[#2D6A4F] text-white py-3 rounded-lg font-semibold shadow-lg flex items-center justify-center gap-2 hover:bg-[#1B4332] transition-colors text-sm"
                                    >
                                        <ShoppingCart className="w-4 h-4" /> Add to Cart
                                    </button>
                                </div>
                            </div>

                            <div className="cursor-pointer" onClick={() => setSelectedProduct({ ...product, image: imageUrl, weight })}>
                                <h3 className="font-semibold text-[#1B4332] leading-tight group-hover:text-[#2D6A4F] transition-colors mb-1">{product.name}</h3>
                                <div className="text-xs text-gray-400 font-medium mb-2">{weight}</div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-[10px] text-gray-400 uppercase tracking-wider">Price</span>
                                        <div className="text-lg font-bold text-[#1B4332]">₹{product.price}</div>
                                    </div>
                                    <div className="flex text-[#2D6A4F] gap-0.5">
                                        {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Product Modal */}
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </div>
    );
}
