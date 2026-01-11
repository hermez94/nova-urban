
'use client';

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { X, Plus, Minus, Trash2, ArrowRight, LogIn } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';

export default function CartDrawer() {
    const { cart, isCartOpen, toggleCart, addToCart, removeFromCart, cartTotal } = useCart();
    const { user } = useAuth();

    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    const itemCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

    return (
        <>
            <div
                className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm transition-opacity"
                onClick={toggleCart}
            />
            <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col">
                {/* Header - "X items selected" style */}
                <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                    <div>
                        <h2 className="text-xl font-bold text-[#1B4332] font-serif">Your Cart</h2>
                        <p className="text-sm text-gray-500">{itemCount} item{itemCount !== 1 ? 's' : ''} selected</p>
                    </div>
                    <button onClick={toggleCart} className="p-2 hover:bg-white rounded-full transition-colors border border-gray-200">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {cart.length === 0 ? (
                        <div className="text-center py-20 text-gray-500">
                            <p className="mb-4">Your cart is empty.</p>
                            <button onClick={toggleCart} className="text-[#2D6A4F] font-semibold hover:underline">
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex gap-4 p-3 bg-gray-50 rounded-xl">
                                <div className="relative w-20 h-20 bg-white rounded-lg overflow-hidden shrink-0 border border-gray-100">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-800 text-sm leading-tight">{item.name}</h3>
                                        <div className="text-[#2D6A4F] font-bold text-sm mt-1">₹{item.price}</div>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-2 py-1">
                                            <button className="p-1 hover:text-[#2D6A4F]" onClick={() => removeFromCart(item.id)}>
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                            <button className="p-1 hover:text-[#2D6A4F]" onClick={() => addToCart(item)}>
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 p-1">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-6 border-t border-gray-100 bg-white space-y-4">
                        <div className="flex items-center justify-between text-lg font-bold text-[#1B4332]">
                            <span>Subtotal</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <p className="text-xs text-center text-gray-500">Shipping calculated at checkout.</p>

                        {/* Checkout button - requires login */}
                        {user ? (
                            <Link
                                href="/checkout"
                                onClick={toggleCart}
                                className="w-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 group"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        ) : (
                            <div className="space-y-3">
                                <Link
                                    href="/login?redirect=/checkout"
                                    onClick={toggleCart}
                                    className="w-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 group"
                                >
                                    <LogIn className="w-4 h-4" />
                                    Login to Checkout
                                </Link>
                                <p className="text-xs text-center text-gray-500">
                                    Please login or create an account to complete your purchase.
                                </p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );
}
