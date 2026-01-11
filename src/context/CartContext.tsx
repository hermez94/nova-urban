
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Product = {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity?: number;
};

type CartContextType = {
    cart: Product[];
    isCartOpen: boolean;
    addToCart: (product: Product) => void;
    removeFromCart: (id: string) => void;
    toggleCart: () => void;
    clearCart: () => void;
    cartTotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<Product[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Load cart from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('nova-cart');
        if (saved) setCart(JSON.parse(saved));
    }, []);

    // Save cart to local storage on change
    useEffect(() => {
        localStorage.setItem('nova-cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(p => p.id === product.id);
            if (existing) {
                return prev.map(p => p.id === product.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (id: string) => {
        setCart(prev => prev.filter(p => p.id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    const toggleCart = () => setIsCartOpen(!isCartOpen);

    const cartTotal = cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);

    return (
        <CartContext.Provider value={{ cart, isCartOpen, addToCart, removeFromCart, toggleCart, clearCart, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within a CartProvider');
    return context;
}
