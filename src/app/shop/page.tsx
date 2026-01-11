
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Filter, Eye } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import ProductModal from '@/components/product/ProductModal';

// Full product catalog
const PRODUCTS = [
    { id: '1', name: 'Ajwa Al Saudi', weight: '500g', price: 1200, category: 'Dates', image: '/images/organic_dates,_medjo_14b6cbba.jpg' },
    { id: '2', name: 'Medjool Jordan', weight: '500g', price: 850, category: 'Dates', image: '/images/organic_dates,_medjo_b01596bb.jpg' },
    { id: '3', name: 'Kimia Dates', weight: '500g', price: 450, category: 'Dates', image: '/images/organic_dates,_medjo_14b6cbba.jpg' },
    { id: '4', name: 'Safawi Dates', weight: '500g', price: 380, category: 'Dates', image: '/images/organic_dates,_medjo_b01596bb.jpg' },
    { id: '5', name: 'Premium California Almonds', weight: '500g', price: 599, category: 'Nuts', image: '/images/premium_dried_almond_44dc30c8.jpg' },
    { id: '6', name: 'Roasted Pistachios', weight: '250g', price: 650, category: 'Nuts', image: '/images/premium_dried_almond_72b4e032.jpg' },
    { id: '7', name: 'Cashew Nuts W320', weight: '500g', price: 720, category: 'Nuts', image: '/images/premium_dried_almond_ddd55255.jpg' },
    { id: '8', name: 'Walnuts Premium', weight: '250g', price: 480, category: 'Nuts', image: '/images/premium_dried_almond_44dc30c8.jpg' },
    { id: '9', name: 'Macadamia Nuts', weight: '200g', price: 890, category: 'Nuts', image: '/images/premium_dried_almond_72b4e032.jpg' },
    { id: '10', name: 'Brazil Nuts', weight: '250g', price: 520, category: 'Nuts', image: '/images/premium_dried_almond_ddd55255.jpg' },
    { id: '11', name: 'Dried Cranberries', weight: '200g', price: 320, category: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_d48e6d1a.jpg' },
    { id: '12', name: 'Golden Raisins', weight: '500g', price: 280, category: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_fcaf27b3.jpg' },
    { id: '13', name: 'Dried Apricots', weight: '250g', price: 350, category: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_d48e6d1a.jpg' },
    { id: '14', name: 'Dried Figs', weight: '250g', price: 420, category: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_fcaf27b3.jpg' },
    { id: '15', name: 'Pumpkin Seeds', weight: '200g', price: 280, category: 'Seeds', image: '/images/organic_seeds,_pumpk_3580461e.jpg' },
    { id: '16', name: 'Chia Seeds Organic', weight: '200g', price: 320, category: 'Seeds', image: '/images/organic_seeds,_pumpk_cb1d2ccb.jpg' },
    { id: '17', name: 'Flax Seeds', weight: '250g', price: 180, category: 'Seeds', image: '/images/organic_seeds,_pumpk_3580461e.jpg' },
    { id: '18', name: 'Sunflower Seeds', weight: '200g', price: 220, category: 'Seeds', image: '/images/organic_seeds,_pumpk_cb1d2ccb.jpg' },
    { id: '19', name: 'Kashmiri Saffron', weight: '1g', price: 450, category: 'Spices', image: '/images/premium_spices,_kash_27396d62.jpg' },
    { id: '20', name: 'Cardamom Premium', weight: '50g', price: 380, category: 'Spices', image: '/images/premium_spices,_kash_f082a85a.jpg' },
    { id: '21', name: 'Black Pepper Whole', weight: '100g', price: 220, category: 'Spices', image: '/images/premium_spices,_kash_fa9fd65a.jpg' },
    { id: '22', name: 'Cinnamon Sticks', weight: '100g', price: 180, category: 'Spices', image: '/images/premium_spices,_kash_27396d62.jpg' },
    { id: '23', name: 'Dark Chocolate Almonds', weight: '200g', price: 420, category: 'Chocolates', image: '/images/premium_organic_choc_edb980de.jpg' },
    { id: '24', name: 'Hazelnut Chocolate Bar', weight: '100g', price: 280, category: 'Chocolates', image: '/images/premium_organic_choc_ff1be62f.jpg' },
    { id: '25', name: 'Chocolate Covered Dates', weight: '200g', price: 380, category: 'Chocolates', image: '/images/premium_organic_choc_edb980de.jpg' },
    { id: '26', name: 'Premium Cocoa Powder', weight: '200g', price: 320, category: 'Chocolates', image: '/images/premium_organic_choc_ff1be62f.jpg' },
];

const CATEGORIES = ['All', 'Dates', 'Nuts', 'Dry Fruits & Berries', 'Seeds', 'Spices', 'Chocolates'];

type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    weight: string;
};

export default function ShopPage() {
    const { addToCart } = useCart();
    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const filteredProducts = activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory);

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
                    <p className="text-white/60 mt-2">Premium organic dry fruits, nuts, and spices</p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12">
                {/* Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map(cat => (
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
                    {filteredProducts.map(product => (
                        <div key={product.id} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                            <div
                                className="relative aspect-square bg-[#FAFAFA] rounded-xl overflow-hidden mb-4 cursor-pointer"
                                onClick={() => setSelectedProduct(product)}
                            >
                                <Image
                                    src={product.image}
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
                                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                                        className="w-full bg-[#2D6A4F] text-white py-3 rounded-lg font-semibold shadow-lg flex items-center justify-center gap-2 hover:bg-[#1B4332] transition-colors text-sm"
                                    >
                                        <ShoppingCart className="w-4 h-4" /> Add to Cart
                                    </button>
                                </div>
                            </div>

                            <div className="cursor-pointer" onClick={() => setSelectedProduct(product)}>
                                <h3 className="font-semibold text-[#1B4332] leading-tight group-hover:text-[#2D6A4F] transition-colors mb-1">{product.name}</h3>
                                <div className="text-xs text-gray-400 font-medium mb-2">{product.weight}</div>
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
                    ))}
                </div>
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
