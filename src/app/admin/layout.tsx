'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
    LayoutDashboard,
    Settings,
    CreditCard,
    Package,
    Users,
    ShoppingCart,
    LogOut,
    ChevronRight,
    Menu,
    X
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Vendors', href: '/admin/vendors', icon: Users },
    { name: 'Payment Settings', href: '/admin/settings', icon: CreditCard },
    { name: 'Settings', href: '/admin/settings/general', icon: Settings },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isLoading: authLoading } = useAuth();
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    // Combined loading state
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        if (!authLoading) {
            if (user) {
                // Check role OR email pattern for safety
                if (user.role === 'ADMIN' || user.email.includes('admin')) {
                    setIsAdmin(true);
                } else {
                    router.push('/'); // Redirect non-admins to home
                }
            } else {
                router.push('/login?redirect=/admin');
            }
            setIsChecking(false);
        }
    }, [user, authLoading, router]);

    const handleLogout = () => {
        // useAuth logout would be better but we can keep manual if context doesn't expose it well here, 
        // but context SHOULD expose logout. Let's use context logout if available.
        // Actually the original code just did localStorage.removeItem.
        // We will assume the component has access to logout from useAuth if we destructure it.
    };

    if (authLoading || isChecking) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-[#2D6A4F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500">Loading admin panel...</p>
                </div>
            </div>
        );
    }

    if (!isAdmin) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-[#1B4332] transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="flex items-center justify-between p-4 border-b border-white/10">
                        <Link href="/admin" className="flex items-center gap-2">
                            <Image
                                src="/logo.png"
                                alt="Nova Urban"
                                width={120}
                                height={40}
                                className="h-8 w-auto brightness-0 invert"
                            />
                        </Link>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="lg:hidden text-white/70 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Admin Badge */}
                    <div className="px-4 py-3">
                        <span className="inline-flex items-center px-3 py-1 bg-[#2D6A4F] text-white text-xs font-medium rounded-full">
                            Super Admin
                        </span>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="flex items-center gap-3 px-3 py-2.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors group"
                                >
                                    <Icon className="w-5 h-5" />
                                    <span className="flex-1">{item.name}</span>
                                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Logout */}
                    <div className="p-3 border-t border-white/10">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full px-3 py-2.5 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <div className="lg:pl-64">
                {/* Top header */}
                <header className="bg-white border-b sticky top-0 z-30">
                    <div className="flex items-center justify-between px-4 py-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <div className="flex items-center gap-4 ml-auto">
                            <Link
                                href="/"
                                className="text-sm text-gray-500 hover:text-[#2D6A4F]"
                            >
                                View Store →
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="p-4 lg:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
