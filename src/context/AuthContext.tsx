
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Address = {
    id: string;
    label: string;
    name: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    isDefault: boolean;
};

export type Order = {
    id: string;
    date: string;
    status: 'Processing' | 'In Transit' | 'Delivered' | 'Cancelled';
    total: number;
    items: {
        name: string;
        quantity: number;
        price: number;
        image: string;
    }[];
};

export type WishlistItem = {
    id: string;
    name: string;
    price: number;
    image: string;
};

export type User = {
    id: string;
    email: string;
    name: string;
    phone?: string;
    addresses: Address[];
    orders: Order[];
    wishlist: WishlistItem[];
    createdAt: string;
    role: 'CUSTOMER' | 'ADMIN' | 'VENDOR';
};

type AuthContextType = {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    signup: (email: string, password: string, name: string) => Promise<boolean>;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
    addAddress: (address: Omit<Address, 'id'>) => void;
    updateAddress: (id: string, address: Partial<Address>) => void;
    deleteAddress: (id: string) => void;
    setDefaultAddress: (id: string) => void;
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: string) => void;
    addOrder: (order: Omit<Order, 'id' | 'date'>) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('nova-user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setIsLoading(false);
    }, []);

    // Save user to localStorage whenever it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem('nova-user', JSON.stringify(user));
        } else {
            localStorage.removeItem('nova-user');
        }
    }, [user]);

    const login = async (email: string, password: string): Promise<boolean> => {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                const userData = await res.json();
                // Ensure required arrays exist for context state
                const contextUser: User = {
                    ...userData,
                    wishlist: userData.wishlist || [],
                    orders: userData.orders || [],
                    addresses: userData.addresses || [],
                    // Ensure role is set (DB has it, but fallback if needed)
                    role: userData.role || 'CUSTOMER'
                };
                setUser(contextUser);
                return true;
            }
            return false;
        } catch (error) {
            console.error('Login error:', error);
            return false;
        }
    };

    const signup = async (email: string, password: string, name: string): Promise<boolean> => {
        // Check if email already exists
        const savedUsers = JSON.parse(localStorage.getItem('nova-users') || '[]');
        if (savedUsers.some((u: { email: string }) => u.email === email)) {
            return false;
        }

        const newUser: User & { password: string } = {
            id: `user_${Date.now()}`,
            email,
            password,
            name,
            addresses: [],
            orders: [],
            wishlist: [],
            role: email.toLowerCase().includes('admin') ? 'ADMIN' : 'CUSTOMER',
            createdAt: new Date().toISOString(),
        };

        savedUsers.push(newUser);
        localStorage.setItem('nova-users', JSON.stringify(savedUsers));

        const { password: _, ...userData } = newUser;
        setUser(userData);
        return true;
    };

    const logout = () => {
        setUser(null);
    };

    const updateUser = (updates: Partial<User>) => {
        if (user) {
            const updatedUser = { ...user, ...updates };
            setUser(updatedUser);

            // Also update in users list
            const savedUsers = JSON.parse(localStorage.getItem('nova-users') || '[]');
            const userIndex = savedUsers.findIndex((u: { id: string }) => u.id === user.id);
            if (userIndex !== -1) {
                savedUsers[userIndex] = { ...savedUsers[userIndex], ...updates };
                localStorage.setItem('nova-users', JSON.stringify(savedUsers));
            }
        }
    };

    const addAddress = (address: Omit<Address, 'id'>) => {
        if (user) {
            const newAddress: Address = {
                ...address,
                id: `addr_${Date.now()}`,
                isDefault: user.addresses.length === 0 ? true : address.isDefault,
            };

            let updatedAddresses = [...user.addresses];
            if (newAddress.isDefault) {
                updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
            }
            updatedAddresses.push(newAddress);

            updateUser({ addresses: updatedAddresses });
        }
    };

    const updateAddress = (id: string, updates: Partial<Address>) => {
        if (user) {
            const updatedAddresses = user.addresses.map(a =>
                a.id === id ? { ...a, ...updates } : a
            );
            updateUser({ addresses: updatedAddresses });
        }
    };

    const deleteAddress = (id: string) => {
        if (user) {
            const updatedAddresses = user.addresses.filter(a => a.id !== id);
            updateUser({ addresses: updatedAddresses });
        }
    };

    const setDefaultAddress = (id: string) => {
        if (user) {
            const updatedAddresses = user.addresses.map(a => ({
                ...a,
                isDefault: a.id === id,
            }));
            updateUser({ addresses: updatedAddresses });
        }
    };

    const addToWishlist = (item: WishlistItem) => {
        if (user && !user.wishlist.some(w => w.id === item.id)) {
            updateUser({ wishlist: [...user.wishlist, item] });
        }
    };

    const removeFromWishlist = (id: string) => {
        if (user) {
            updateUser({ wishlist: user.wishlist.filter(w => w.id !== id) });
        }
    };

    const addOrder = (order: Omit<Order, 'id' | 'date'>) => {
        if (user) {
            const newOrder: Order = {
                ...order,
                id: `NU${Date.now().toString().slice(-10)}`,
                date: new Date().toISOString(),
            };
            updateUser({ orders: [newOrder, ...user.orders] });
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            login,
            signup,
            logout,
            updateUser,
            addAddress,
            updateAddress,
            deleteAddress,
            setDefaultAddress,
            addToWishlist,
            removeFromWishlist,
            addOrder,
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
}
