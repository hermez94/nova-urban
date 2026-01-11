
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu, X, LogIn } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import CartDrawer from '../cart/CartDrawer';
import { useState } from 'react';

export default function Header() {
    const { cart, toggleCart } = useCart();
    const { user } = useAuth();
    const cartCount = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100/50">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/logo.png"
                            alt="Nova Urban"
                            width={160}
                            height={50}
                            className="h-10 w-auto"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-10 text-xs font-semibold text-gray-600 uppercase tracking-[0.2em]">
                        <Link href="/" className="hover:text-[#2D6A4F] transition-colors">Home</Link>
                        <Link href="/shop" className="hover:text-[#2D6A4F] transition-colors">Shop</Link>
                        <Link href="/about" className="hover:text-[#2D6A4F] transition-colors">About</Link>
                        <Link href="/contact" className="hover:text-[#2D6A4F] transition-colors">Contact</Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        {/* Profile/Login Icon */}
                        {user ? (
                            <Link
                                href="/profile"
                                className="p-3 hover:bg-gray-50 rounded-full transition-colors group flex items-center gap-2"
                                aria-label="Profile"
                            >
                                <div className="w-8 h-8 bg-[#E8F5E9] rounded-full flex items-center justify-center text-[#2D6A4F] font-bold text-sm">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="hidden lg:block text-sm font-medium text-gray-700">{user.name.split(' ')[0]}</span>
                            </Link>
                        ) : (
                            <Link
                                href="/login"
                                className="p-3 hover:bg-gray-50 rounded-full transition-colors group flex items-center gap-2"
                                aria-label="Login"
                            >
                                <LogIn className="w-5 h-5 text-gray-700 group-hover:text-[#2D6A4F] transition-colors" />
                                <span className="hidden lg:block text-sm font-medium text-gray-700 group-hover:text-[#2D6A4F]">Login</span>
                            </Link>
                        )}

                        {/* Cart */}
                        <button
                            onClick={toggleCart}
                            className="p-3 hover:bg-gray-50 rounded-full transition-colors relative group"
                            aria-label="Cart"
                        >
                            <ShoppingBag className="w-6 h-6 text-gray-700 group-hover:text-[#2D6A4F] transition-colors" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#2D6A4F] text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 hover:bg-gray-50 rounded-full transition-colors"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-gray-100 bg-white">
                        <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
                            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#2D6A4F] font-medium">Home</Link>
                            <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#2D6A4F] font-medium">Shop</Link>
                            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#2D6A4F] font-medium">About</Link>
                            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#2D6A4F] font-medium">Contact</Link>
                            <hr className="my-2" />
                            {user ? (
                                <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 hover:text-[#2D6A4F] font-medium flex items-center gap-2">
                                    <div className="w-6 h-6 bg-[#E8F5E9] rounded-full flex items-center justify-center text-[#2D6A4F] font-bold text-xs">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    My Profile
                                </Link>
                            ) : (
                                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#2D6A4F] font-semibold flex items-center gap-2">
                                    <LogIn className="w-4 h-4" /> Login / Sign Up
                                </Link>
                            )}
                        </nav>
                    </div>
                )}
            </header>
            <CartDrawer />
        </>
    );
}
