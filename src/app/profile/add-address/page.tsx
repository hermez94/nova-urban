
'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

function AddAddressForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isNewUser = searchParams.get('new') === 'true';
    const { user, addAddress } = useAuth();

    const [loading, setLoading] = useState(false);
    const [address, setAddress] = useState({
        label: 'Home',
        name: '',
        phone: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: 'Karnataka',
        pincode: '',
        isDefault: true,
    });

    // Redirect if not logged in - using useEffect to avoid setState during render
    useEffect(() => {
        if (!user) {
            router.push('/login');
        } else {
            // Set the name from user once loaded
            setAddress(prev => ({ ...prev, name: user.name }));
        }
    }, [user, router]);

    // Show loading while checking auth
    if (!user) {
        return (
            <div className="flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        addAddress(address);

        setTimeout(() => {
            router.push('/profile');
        }, 500);
    };

    const handleSkip = () => {
        router.push('/profile');
    };

    return (
        <div className="max-w-xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-[#2D6A4F]" />
                </div>
                <h1 className="text-2xl font-bold text-[#1B4332] font-serif">
                    {isNewUser ? 'Add Your First Address' : 'Add New Address'}
                </h1>
                <p className="text-gray-500 mt-2">
                    {isNewUser
                        ? 'Add a delivery address to complete your profile (you can skip this)'
                        : 'Add a new delivery address to your account'
                    }
                </p>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Address Label</label>
                        <div className="flex gap-2">
                            {['Home', 'Office', 'Other'].map((label) => (
                                <button
                                    key={label}
                                    type="button"
                                    onClick={() => setAddress({ ...address, label })}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${address.label === label
                                            ? 'bg-[#2D6A4F] text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                required
                                value={address.name}
                                onChange={(e) => setAddress({ ...address, name: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                required
                                value={address.phone}
                                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                placeholder="+91 98765 43210"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 1</label>
                        <input
                            type="text"
                            required
                            value={address.addressLine1}
                            onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                            placeholder="House No., Building Name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Address Line 2 (Optional)</label>
                        <input
                            type="text"
                            value={address.addressLine2}
                            onChange={(e) => setAddress({ ...address, addressLine2: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                            placeholder="Street, Area, Landmark"
                        />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                            <input
                                type="text"
                                required
                                value={address.city}
                                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                placeholder="Bangalore"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                            <select
                                value={address.state}
                                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none bg-white"
                            >
                                <option>Karnataka</option>
                                <option>Tamil Nadu</option>
                                <option>Kerala</option>
                                <option>Andhra Pradesh</option>
                                <option>Telangana</option>
                                <option>Maharashtra</option>
                                <option>Gujarat</option>
                                <option>Delhi</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">PIN Code</label>
                            <input
                                type="text"
                                required
                                value={address.pincode}
                                onChange={(e) => setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                placeholder="560038"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                        <input
                            type="checkbox"
                            id="default"
                            checked={address.isDefault}
                            onChange={(e) => setAddress({ ...address, isDefault: e.target.checked })}
                            className="w-4 h-4 accent-[#2D6A4F]"
                        />
                        <label htmlFor="default" className="text-sm text-gray-700">Set as default address</label>
                    </div>

                    <div className="flex gap-4 pt-4">
                        {isNewUser ? (
                            <button
                                type="button"
                                onClick={handleSkip}
                                className="flex-1 border border-gray-200 py-4 rounded-lg font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                            >
                                Skip for Now
                            </button>
                        ) : (
                            <Link
                                href="/profile"
                                className="flex items-center justify-center gap-2 px-6 py-4 border border-gray-200 rounded-lg font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" /> Back
                            </Link>
                        )}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-[#2D6A4F] text-white py-4 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    Save Address
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function AddAddressPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <Suspense fallback={
                <div className="flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin"></div>
                </div>
            }>
                <AddAddressForm />
            </Suspense>
        </div>
    );
}
