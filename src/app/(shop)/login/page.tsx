
'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const redirect = searchParams.get('redirect') || '/profile';
    const { login, signup, user } = useAuth();

    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    // Redirect if already logged in - using useEffect to avoid setState during render
    useEffect(() => {
        if (user) {
            router.push(redirect);
        }
    }, [user, redirect, router]);

    // Show loading while redirecting
    if (user) {
        return (
            <div className="flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                const success = await login(form.email, form.password);
                if (success) {
                    router.push(redirect);
                } else {
                    setError('Invalid email or password');
                }
            } else {
                if (form.password !== form.confirmPassword) {
                    setError('Passwords do not match');
                    setLoading(false);
                    return;
                }
                if (form.password.length < 6) {
                    setError('Password must be at least 6 characters');
                    setLoading(false);
                    return;
                }
                const success = await signup(form.email, form.password, form.name);
                if (success) {
                    // If we have a specific redirect (not the default /profile), use it
                    if (redirect && redirect !== '/profile') {
                        router.push(redirect);
                    } else {
                        router.push('/profile/add-address?new=true');
                    }
                } else {
                    setError('Email already registered');
                }
            }
        } catch {
            setError('Something went wrong. Please try again.');
        }

        setLoading(false);
    };

    return (
        <div className="max-w-md w-full">
            {/* Logo */}
            <div className="text-center mb-8">
                <Link href="/" className="inline-block">
                    <Image
                        src="/logo.png"
                        alt="Nova Urban"
                        width={180}
                        height={56}
                        className="h-14 w-auto mx-auto"
                    />
                </Link>
                <p className="text-gray-500 mt-2">
                    {isLogin ? 'Welcome back!' : 'Create your account'}
                </p>
            </div>

            {/* Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
                {/* Toggle */}
                <div className="flex gap-4 mb-6">
                    <button
                        onClick={() => { setIsLogin(true); setError(''); }}
                        className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${isLogin ? 'bg-[#2D6A4F] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => { setIsLogin(false); setError(''); }}
                        className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${!isLogin ? 'bg-[#2D6A4F] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Error */}
                {error && (
                    <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    required={!isLogin}
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="email"
                                required
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                value={form.password}
                                onChange={(e) => setForm({ ...form, password: e.target.value })}
                                className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required={!isLogin}
                                    value={form.confirmPassword}
                                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>
                    )}

                    {isLogin && (
                        <div className="flex justify-end">
                            <button type="button" className="text-sm text-[#2D6A4F] hover:underline">
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#2D6A4F] text-white py-4 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <>
                                {isLogin ? 'Login' : 'Create Account'}
                                <ArrowRight className="w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>

                {!isLogin && (
                    <p className="text-xs text-gray-500 text-center mt-4">
                        By creating an account, you agree to our{' '}
                        <Link href="/terms" className="text-[#2D6A4F] hover:underline">Terms</Link>
                        {' '}and{' '}
                        <Link href="/privacy-policy" className="text-[#2D6A4F] hover:underline">Privacy Policy</Link>
                    </p>
                )}
            </div>

            {/* Back to home */}
            <p className="text-center mt-6 text-gray-500 text-sm">
                <Link href="/" className="hover:text-[#2D6A4F]">← Back to Home</Link>
            </p>
        </div>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
            <Suspense fallback={
                <div className="w-8 h-8 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin"></div>
            }>
                <LoginForm />
            </Suspense>
        </div>
    );
}
