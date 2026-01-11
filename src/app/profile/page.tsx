
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { User, Package, Heart, MapPin, Settings, LogOut, Plus, Edit2, Trash2, Eye, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

type ProfileTab = 'orders' | 'wishlist' | 'addresses' | 'settings';

export default function ProfilePage() {
    const router = useRouter();
    const { user, isLoading, logout, updateUser, deleteAddress, setDefaultAddress, removeFromWishlist } = useAuth();
    const { addToCart } = useCart();
    const [activeTab, setActiveTab] = useState<ProfileTab>('orders');
    const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
    const [editingProfile, setEditingProfile] = useState(false);
    const [profileForm, setProfileForm] = useState({ name: '', email: '', phone: '' });

    useEffect(() => {
        if (user) {
            setProfileForm({ name: user.name, email: user.email, phone: user.phone || '' });
        }
    }, [user]);

    // Redirect if not logged in - using useEffect to avoid setState during render
    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login?redirect=/profile');
        }
    }, [isLoading, user, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    // Show loading while redirecting
    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    const handleSaveProfile = () => {
        updateUser(profileForm);
        setEditingProfile(false);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'In Transit': return 'bg-blue-100 text-blue-700';
            case 'Processing': return 'bg-yellow-100 text-yellow-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const tabs = [
        { id: 'orders', label: 'My Orders', icon: Package, count: user.orders.length },
        { id: 'wishlist', label: 'Wishlist', icon: Heart, count: user.wishlist.length },
        { id: 'addresses', label: 'Addresses', icon: MapPin, count: user.addresses.length },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-[#1B4332] py-12">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-[#2D6A4F] text-3xl font-bold">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white font-serif">{user.name}</h1>
                            <p className="text-white/60">{user.email}</p>
                            <p className="text-white/40 text-sm">Member since {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-4 gap-8">

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as ProfileTab)}
                                    className={`w-full flex items-center justify-between px-6 py-4 text-left transition-colors ${activeTab === tab.id
                                            ? 'bg-[#E8F5E9] text-[#2D6A4F] font-semibold border-l-4 border-[#2D6A4F]'
                                            : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <tab.icon className="w-5 h-5" />
                                        {tab.label}
                                    </div>
                                    {tab.count !== undefined && tab.count > 0 && (
                                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{tab.count}</span>
                                    )}
                                </button>
                            ))}
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-3 px-6 py-4 text-left text-red-500 hover:bg-red-50 transition-colors border-t"
                            >
                                <LogOut className="w-5 h-5" />
                                Logout
                            </button>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">

                        {/* Orders Tab */}
                        {activeTab === 'orders' && (
                            <div className="space-y-4">
                                <h2 className="text-xl font-bold text-[#1B4332]">My Orders</h2>

                                {user.orders.length === 0 ? (
                                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                                        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-700 mb-2">No orders yet</h3>
                                        <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
                                        <Link href="/shop" className="inline-block bg-[#2D6A4F] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors">
                                            Browse Products
                                        </Link>
                                    </div>
                                ) : (
                                    user.orders.map(order => (
                                        <div key={order.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                                            <div className="p-4 border-b flex items-center justify-between">
                                                <div>
                                                    <p className="font-semibold text-[#1B4332]">Order #{order.id}</p>
                                                    <p className="text-sm text-gray-500">Placed on {new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </div>

                                            <div className="p-4">
                                                {order.items.slice(0, selectedOrder === order.id ? order.items.length : 1).map((item, idx) => (
                                                    <div key={idx} className="flex items-center gap-4 py-2">
                                                        <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <p className="font-medium text-gray-800">{item.name}</p>
                                                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                                        </div>
                                                        <p className="font-semibold text-[#2D6A4F]">₹{item.price}</p>
                                                    </div>
                                                ))}
                                                {order.items.length > 1 && selectedOrder !== order.id && (
                                                    <p className="text-sm text-gray-400 mt-2">+{order.items.length - 1} more items</p>
                                                )}
                                            </div>

                                            <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
                                                <p className="font-bold text-[#1B4332]">Total: ₹{order.total}</p>
                                                <button
                                                    onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                                                    className="flex items-center gap-1 text-sm text-[#2D6A4F] hover:underline"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                    {selectedOrder === order.id ? 'Hide' : 'View'} Details
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}

                        {/* Wishlist Tab */}
                        {activeTab === 'wishlist' && (
                            <div className="space-y-4">
                                <h2 className="text-xl font-bold text-[#1B4332]">My Wishlist</h2>

                                {user.wishlist.length === 0 ? (
                                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                                        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-700 mb-2">Your wishlist is empty</h3>
                                        <p className="text-gray-500 mb-6">Save items you love to your wishlist</p>
                                        <Link href="/shop" className="inline-block bg-[#2D6A4F] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors">
                                            Browse Products
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {user.wishlist.map(item => (
                                            <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden group">
                                                <div className="relative aspect-square bg-gray-100">
                                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                    <button
                                                        onClick={() => removeFromWishlist(item.id)}
                                                        className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-red-500 shadow-md hover:bg-red-50"
                                                    >
                                                        <Heart className="w-4 h-4 fill-current" />
                                                    </button>
                                                </div>
                                                <div className="p-4">
                                                    <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                                                    <p className="text-[#2D6A4F] font-bold">₹{item.price}</p>
                                                    <button
                                                        onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, image: item.image })}
                                                        className="w-full mt-3 py-2 rounded-lg font-semibold text-sm transition-colors bg-[#2D6A4F] text-white hover:bg-[#1B4332] flex items-center justify-center gap-2"
                                                    >
                                                        <ShoppingCart className="w-4 h-4" /> Add to Cart
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Addresses Tab */}
                        {activeTab === 'addresses' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-xl font-bold text-[#1B4332]">Saved Addresses</h2>
                                    <Link href="/profile/add-address" className="flex items-center gap-2 bg-[#2D6A4F] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#1B4332] transition-colors">
                                        <Plus className="w-4 h-4" /> Add New Address
                                    </Link>
                                </div>

                                {user.addresses.length === 0 ? (
                                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                                        <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-700 mb-2">No addresses saved</h3>
                                        <p className="text-gray-500 mb-6">Add an address for faster checkout</p>
                                        <Link href="/profile/add-address" className="inline-block bg-[#2D6A4F] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors">
                                            Add Address
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {user.addresses.map(addr => (
                                            <div key={addr.id} className={`bg-white rounded-xl shadow-sm p-6 relative ${addr.isDefault ? 'ring-2 ring-[#2D6A4F]' : ''}`}>
                                                {addr.isDefault && (
                                                    <span className="absolute top-4 right-4 bg-[#E8F5E9] text-[#2D6A4F] text-xs font-semibold px-2 py-1 rounded-full">
                                                        Default
                                                    </span>
                                                )}
                                                <div className="flex items-center gap-2 mb-3">
                                                    <MapPin className="w-4 h-4 text-[#2D6A4F]" />
                                                    <span className="font-semibold text-gray-800">{addr.label}</span>
                                                </div>
                                                <p className="text-gray-700 font-medium">{addr.name}</p>
                                                <p className="text-gray-500 text-sm mt-1">{addr.addressLine1}</p>
                                                {addr.addressLine2 && <p className="text-gray-500 text-sm">{addr.addressLine2}</p>}
                                                <p className="text-gray-500 text-sm">{addr.city}, {addr.state} - {addr.pincode}</p>
                                                <p className="text-gray-500 text-sm mt-2">{addr.phone}</p>

                                                <div className="flex gap-4 mt-4 pt-4 border-t">
                                                    {!addr.isDefault && (
                                                        <>
                                                            <button
                                                                onClick={() => setDefaultAddress(addr.id)}
                                                                className="text-sm text-gray-500 hover:text-gray-700"
                                                            >
                                                                Set as Default
                                                            </button>
                                                            <button
                                                                onClick={() => deleteAddress(addr.id)}
                                                                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
                                                            >
                                                                <Trash2 className="w-3 h-3" /> Delete
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Settings Tab */}
                        {activeTab === 'settings' && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-[#1B4332]">Account Settings</h2>

                                <div className="bg-white rounded-xl shadow-sm p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-semibold text-gray-800">Personal Information</h3>
                                        <button
                                            onClick={() => setEditingProfile(!editingProfile)}
                                            className="text-sm text-[#2D6A4F] hover:underline flex items-center gap-1"
                                        >
                                            <Edit2 className="w-3 h-3" /> {editingProfile ? 'Cancel' : 'Edit'}
                                        </button>
                                    </div>

                                    {editingProfile ? (
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                                <input
                                                    type="text"
                                                    value={profileForm.name}
                                                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    value={profileForm.phone}
                                                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <button
                                                    onClick={handleSaveProfile}
                                                    className="bg-[#2D6A4F] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors"
                                                >
                                                    Save Changes
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-sm text-gray-500">Full Name</p>
                                                <p className="font-medium text-gray-800">{user.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Email</p>
                                                <p className="font-medium text-gray-800">{user.email}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500">Phone</p>
                                                <p className="font-medium text-gray-800">{user.phone || 'Not added'}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="bg-red-50 rounded-xl p-6 border border-red-100">
                                    <h3 className="font-semibold text-red-700 mb-2">Danger Zone</h3>
                                    <p className="text-red-600 text-sm mb-4">Logging out will remove your session. You can login again anytime.</p>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
