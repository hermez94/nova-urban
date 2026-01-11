
'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CreditCard, Truck, Lock, CheckCircle, CheckCircle2 } from 'lucide-react';

type CheckoutStep = 'address' | 'payment' | 'success';

export default function CheckoutPage() {
    const router = useRouter();
    const { cart, cartTotal, clearCart } = useCart();
    const { user, addOrder, isLoading } = useAuth();

    const [step, setStep] = useState<CheckoutStep>('address');
    const [showPaymentModal, setShowPaymentModal] = useState(false);

    const [address, setAddress] = useState({
        fullName: '',
        phone: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: 'Karnataka',
        pincode: '',
    });

    const [paymentDetails, setPaymentDetails] = useState({
        cardNumber: '',
        expiry: '',
        cvc: '',
        cardName: '',
    });

    const shippingCost = cartTotal > 500 ? 0 : 50;
    const totalAmount = cartTotal + shippingCost;

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login?redirect=/checkout');
        }
    }, [user, isLoading, router]);

    // Pre-fill address from user profile
    useEffect(() => {
        if (user) {
            const defaultAddr = user.addresses.find(a => a.isDefault);
            if (defaultAddr) {
                setAddress({
                    fullName: defaultAddr.name,
                    phone: defaultAddr.phone,
                    addressLine1: defaultAddr.addressLine1,
                    addressLine2: defaultAddr.addressLine2 || '',
                    city: defaultAddr.city,
                    state: defaultAddr.state,
                    pincode: defaultAddr.pincode,
                });
            } else if (user.name) {
                setAddress(prev => ({ ...prev, fullName: user.name }));
            }
        }
    }, [user]);

    const handleAddressSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
    };

    const handlePaymentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setShowPaymentModal(true);
    };

    const processPayment = () => {
        // Save order to user's account
        if (user) {
            const orderItems = cart.map(item => ({
                name: item.name,
                quantity: item.quantity || 1,
                price: item.price * (item.quantity || 1),
                image: item.image,
            }));

            addOrder({
                status: 'Processing',
                total: totalAmount,
                items: orderItems,
            });
        }

        // Complete payment
        setTimeout(() => {
            setShowPaymentModal(false);
            setStep('success');
            if (clearCart) clearCart();
        }, 2000);
    };

    // Show loading while checking auth
    if (isLoading || !user) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading...</p>
                </div>
            </div>
        );
    }

    // Empty cart check
    if (cart.length === 0 && step !== 'success') {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-[#1B4332] mb-4">Your cart is empty</h1>
                    <Link href="/shop" className="text-[#2D6A4F] hover:underline">Continue Shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center">
                            <Image
                                src="/logo.png"
                                alt="Nova Urban"
                                width={140}
                                height={45}
                                className="h-10 w-auto"
                            />
                        </Link>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Lock className="w-4 h-4" />
                            Secure Checkout
                        </div>
                    </div>
                </div>
            </div>

            {/* Progress Steps */}
            {step !== 'success' && (
                <div className="bg-white border-b">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-center gap-4 text-sm">
                            <div className="flex items-center gap-2 text-green-600">
                                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs bg-green-100">
                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                </div>
                                Logged In
                            </div>
                            <div className="w-8 h-px bg-gray-300"></div>
                            <div className={`flex items-center gap-2 ${step === 'address' ? 'text-[#2D6A4F] font-semibold' : step === 'payment' ? 'text-green-600' : 'text-gray-400'}`}>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 'address' ? 'bg-[#2D6A4F] text-white' : step === 'payment' ? 'bg-green-100' : 'bg-gray-200'}`}>
                                    {step === 'payment' ? <CheckCircle2 className="w-4 h-4 text-green-600" /> : '1'}
                                </div>
                                Delivery
                            </div>
                            <div className="w-8 h-px bg-gray-300"></div>
                            <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#2D6A4F] font-semibold' : 'text-gray-400'}`}>
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 'payment' ? 'bg-[#2D6A4F] text-white' : 'bg-gray-200'}`}>2</div>
                                Payment
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="container mx-auto px-4 py-8">
                {step === 'success' ? (
                    <div className="max-w-lg mx-auto text-center py-16">
                        <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-[#2D6A4F]" />
                        </div>
                        <h1 className="text-3xl font-bold text-[#1B4332] font-serif mb-4">Order Confirmed!</h1>
                        <p className="text-gray-600 mb-2">Thank you for your purchase, {user.name}!</p>
                        <p className="text-gray-500 text-sm mb-8">Order #NU{Date.now().toString().slice(-8)}</p>
                        <p className="text-gray-600 mb-8">
                            We've sent a confirmation email to <span className="font-semibold">{user.email}</span>
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Link
                                href="/profile"
                                className="inline-block border border-[#2D6A4F] text-[#2D6A4F] px-6 py-3 rounded-lg font-semibold hover:bg-[#E8F5E9] transition-colors"
                            >
                                View Orders
                            </Link>
                            <Link
                                href="/shop"
                                className="inline-block bg-[#2D6A4F] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2">

                            {/* Step 1: Address */}
                            {step === 'address' && (
                                <div className="bg-white rounded-xl p-6 shadow-sm">
                                    <h2 className="text-xl font-bold text-[#1B4332] mb-6 flex items-center gap-2">
                                        <Truck className="w-5 h-5" /> Delivery Address
                                    </h2>

                                    {/* Logged in user info */}
                                    <div className="mb-6 p-4 bg-[#E8F5E9] rounded-lg flex items-center gap-3">
                                        <div className="w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white font-bold">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-medium text-[#1B4332]">{user.name}</p>
                                            <p className="text-sm text-gray-600">{user.email}</p>
                                        </div>
                                        <CheckCircle2 className="w-5 h-5 text-[#2D6A4F] ml-auto" />
                                    </div>

                                    <form onSubmit={handleAddressSubmit} className="space-y-4">
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={address.fullName}
                                                    onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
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
                                                placeholder="Street, Area"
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
                                                    <option>Maharashtra</option>
                                                    <option>Delhi</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">PIN Code</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={address.pincode}
                                                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                                    placeholder="560038"
                                                />
                                            </div>
                                        </div>

                                        <div className="pt-4">
                                            <button
                                                type="submit"
                                                className="w-full bg-[#2D6A4F] text-white py-3 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors"
                                            >
                                                Continue to Payment
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {/* Step 2: Payment */}
                            {step === 'payment' && (
                                <div className="bg-white rounded-xl p-6 shadow-sm">
                                    <h2 className="text-xl font-bold text-[#1B4332] mb-6 flex items-center gap-2">
                                        <CreditCard className="w-5 h-5" /> Payment
                                    </h2>

                                    <div className="mb-6 p-4 bg-[#F8F9FA] rounded-lg">
                                        <div className="flex items-center gap-3 mb-2">
                                            <Truck className="w-4 h-4 text-gray-500" />
                                            <span className="text-sm font-medium text-gray-700">Delivering to:</span>
                                        </div>
                                        <p className="text-sm text-gray-600">{address.fullName}</p>
                                        <p className="text-sm text-gray-500">{address.addressLine1}, {address.city}, {address.state} - {address.pincode}</p>
                                    </div>

                                    <form onSubmit={handlePaymentSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                                            <input
                                                type="text"
                                                required
                                                value={paymentDetails.cardNumber}
                                                onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim() })}
                                                maxLength={19}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                                placeholder="4242 4242 4242 4242"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
                                            <input
                                                type="text"
                                                required
                                                value={paymentDetails.cardName}
                                                onChange={(e) => setPaymentDetails({ ...paymentDetails, cardName: e.target.value })}
                                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                                placeholder="John Doe"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={paymentDetails.expiry}
                                                    onChange={(e) => {
                                                        let val = e.target.value.replace(/\D/g, '');
                                                        if (val.length >= 2) val = val.slice(0, 2) + '/' + val.slice(2, 4);
                                                        setPaymentDetails({ ...paymentDetails, expiry: val });
                                                    }}
                                                    maxLength={5}
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                                    placeholder="MM/YY"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">CVC</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={paymentDetails.cvc}
                                                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cvc: e.target.value.replace(/\D/g, '') })}
                                                    maxLength={3}
                                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                                    placeholder="123"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-4">
                                            <Lock className="w-3 h-3" />
                                            Your payment information is encrypted and secure
                                        </div>

                                        <div className="flex gap-4 pt-4">
                                            <button
                                                type="button"
                                                onClick={() => setStep('address')}
                                                className="px-6 py-3 border border-gray-200 rounded-lg font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                                            >
                                                Back
                                            </button>
                                            <button
                                                type="submit"
                                                className="flex-1 bg-[#2D6A4F] text-white py-4 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors flex items-center justify-center gap-2"
                                            >
                                                Pay ₹{totalAmount}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}
                        </div>

                        {/* Order Summary Sidebar */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
                                <h3 className="text-lg font-bold text-[#1B4332] mb-4">Order Summary</h3>

                                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                                    {cart.map(item => (
                                        <div key={item.id} className="flex gap-3">
                                            <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#2D6A4F] text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                                                    {item.quantity}
                                                </span>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-800 line-clamp-2">{item.name}</p>
                                                <p className="text-sm text-[#2D6A4F] font-semibold">₹{item.price * (item.quantity || 1)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t pt-4 space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Subtotal</span>
                                        <span className="font-medium">₹{cartTotal}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500">Shipping</span>
                                        <span className="font-medium">{shippingCost === 0 ? 'Free' : `₹${shippingCost}`}</span>
                                    </div>
                                    {shippingCost > 0 && (
                                        <p className="text-xs text-gray-400">Free shipping on orders above ₹500</p>
                                    )}
                                    <div className="flex justify-between text-lg font-bold pt-2 border-t">
                                        <span>Total</span>
                                        <span className="text-[#2D6A4F]">₹{totalAmount}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Payment Processing Modal */}
            {showPaymentModal && (
                <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl max-w-md w-full p-8 text-center relative">
                        <div className="mb-6">
                            <div className="w-16 h-16 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin mx-auto"></div>
                        </div>
                        <h3 className="text-xl font-bold text-[#1B4332] mb-2">Processing Payment</h3>
                        <p className="text-gray-500 mb-4">Please wait while we process your payment...</p>
                        <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                            <Lock className="w-4 h-4" />
                            Powered by Stripe
                        </div>

                        <div className="mt-6">
                            <button
                                onClick={processPayment}
                                className="text-[#2D6A4F] hover:underline text-sm"
                            >
                                Complete Payment
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
