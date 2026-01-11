
'use client';

import Image from 'next/image';
import { X, Star, ShoppingCart, Heart, Minus, Plus, Package, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    weight: string;
    description?: string;
};

type ProductModalProps = {
    product: Product | null;
    onClose: () => void;
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
    const { addToCart } = useCart();
    const { user, addToWishlist, removeFromWishlist } = useAuth();

    if (!product) return null;

    const isInWishlist = user?.wishlist.some(w => w.id === product.id);

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
        });
    };

    const handleWishlist = () => {
        if (!user) return;
        if (isInWishlist) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
            });
        }
    };

    // Default description if not provided
    const description = product.description ||
        `Premium quality ${product.name.toLowerCase()} sourced directly from the finest farms. Our ${product.category.toLowerCase()} are handpicked, carefully processed, and packed fresh to ensure you receive the best quality every time. Rich in nutrients and perfect for healthy snacking or adding to your favorite recipes.`;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80]"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-4xl md:w-full md:max-h-[90vh] bg-white rounded-2xl z-[90] overflow-hidden shadow-2xl flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="text-lg font-semibold text-[#1B4332]">Product Details</h2>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto">
                    <div className="grid md:grid-cols-2 gap-6 p-6">
                        {/* Image Section */}
                        <div className="relative aspect-square bg-[#FAFAFA] rounded-2xl overflow-hidden">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#2D6A4F] border border-[#2D6A4F]/30">
                                {product.category}
                            </div>
                            {user && (
                                <button
                                    onClick={handleWishlist}
                                    className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors ${isInWishlist ? 'bg-red-50 text-red-500' : 'bg-white text-gray-400 hover:text-red-500'
                                        }`}
                                >
                                    <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                                </button>
                            )}
                        </div>

                        {/* Details Section */}
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2 text-[#2D6A4F] mb-2">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                                <span className="text-sm text-gray-500 ml-2">(24 reviews)</span>
                            </div>

                            <h1 className="text-2xl lg:text-3xl font-bold text-[#1B4332] font-serif mb-2">
                                {product.name}
                            </h1>

                            <div className="text-sm text-gray-500 mb-4">{product.weight}</div>

                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-3xl font-bold text-[#2D6A4F]">₹{product.price}</span>
                                <span className="text-lg text-gray-400 line-through">₹{Math.round(product.price * 1.2)}</span>
                                <span className="bg-[#E8F5E9] text-[#2D6A4F] text-xs font-semibold px-2 py-1 rounded-full">20% OFF</span>
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-6">
                                {description}
                            </p>

                            {/* Features */}
                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                                    <Package className="w-5 h-5 text-[#2D6A4F]" />
                                    <span className="text-sm text-gray-600">Premium Quality</span>
                                </div>
                                <div className="flex items-center gap-2 p-3 bg-[#F8F9FA] rounded-lg">
                                    <Truck className="w-5 h-5 text-[#2D6A4F]" />
                                    <span className="text-sm text-gray-600">Free Delivery 500+</span>
                                </div>
                            </div>

                            {/* Add to Cart */}
                            <div className="mt-auto pt-4 border-t">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2"
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
