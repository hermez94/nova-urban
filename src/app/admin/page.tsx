import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import {
    CreditCard,
    ShoppingCart,
    Package,
    Users,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';

export default async function AdminDashboard() {
    // 1. Fetch Key Stats
    const [orderCount, productCount, vendorCount, revenueResult, recentOrders] = await Promise.all([
        prisma.order.count(),
        prisma.product.count(),
        prisma.vendor.count(),
        prisma.transaction.aggregate({
            _sum: { amount: true },
            where: { status: 'success' }
        }),
        prisma.order.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { name: true, email: true } }
            }
        })
    ]);

    // 2. Process Revenue (stored in paise if Razorpay/Cashfree, usually. Assuming paise based on previous code)
    // Transaction schema supports 'amount' as Float. If mirroring engine saved in paise, we divide by 100.
    // However, mirroring engine code `amount: payment.amount` (paise).
    const totalRevenue = (revenueResult._sum.amount || 0) / 100;

    // 3. Fetch Active Gateway (this is stored in PlatformSettings)
    const settings = await prisma.platformSettings.findUnique({
        where: { key: 'payment_gateway' }
    });
    const activeGateway = settings?.activeGateway || 'razorpay';

    const statCards = [
        { title: 'Total Orders', value: orderCount, icon: ShoppingCart, color: 'bg-blue-500', change: '+12%', positive: true },
        { title: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'bg-green-500', change: '+15%', positive: true },
        { title: 'Products', value: productCount, icon: Package, color: 'bg-purple-500', change: '+5', positive: true },
        { title: 'Vendors', value: vendorCount, icon: Users, color: 'bg-orange-500', change: '+2', positive: true },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Welcome back! Here&apos;s what&apos;s happening with your store.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.title} className="bg-white rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-3 rounded-lg ${stat.color}`}>
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                                <span className={`flex items-center text-sm font-medium ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                                    {stat.change}
                                    {stat.positive ? <ArrowUpRight className="w-4 h-4 ml-1" /> : <ArrowDownRight className="w-4 h-4 ml-1" />}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                            <p className="text-gray-500 text-sm mt-1">{stat.title}</p>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Payment Gateway</h2>
                        <Link href="/admin/settings" className="text-sm text-[#2D6A4F] hover:underline">Manage →</Link>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className={`p-3 rounded-lg ${activeGateway === 'razorpay' ? 'bg-blue-100' : 'bg-purple-100'}`}>
                            <CreditCard className={`w-6 h-6 ${activeGateway === 'razorpay' ? 'text-blue-600' : 'text-purple-600'}`} />
                        </div>
                        <div className="flex-1">
                            <p className="font-medium text-gray-900 capitalize">{activeGateway}</p>
                            <p className="text-sm text-gray-500">Active payment gateway</p>
                        </div>
                        <span className="flex items-center gap-1.5 text-sm font-medium text-green-600">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            Active
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
                        <Link href="/admin/orders" className="text-sm text-[#2D6A4F] hover:underline">View All →</Link>
                    </div>

                    {recentOrders.length > 0 ? (
                        <div className="space-y-4">
                            {recentOrders.map(order => (
                                <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-[#2D6A4F]/10 rounded-full flex items-center justify-center text-[#2D6A4F]">
                                            <ShoppingCart className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{order.user.name || 'Ghost User'}</p>
                                            <p className="text-sm text-gray-500">#{order.id.slice(-6)} • {new Date(order.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-gray-900">₹{order.total.toLocaleString()}</p>
                                        <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full uppercase font-bold tracking-wider">
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-gray-500">
                            <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p>No recent orders</p>
                            <p className="text-sm">Orders will appear here</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Link href="/admin/settings" className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <CreditCard className="w-8 h-8 text-[#2D6A4F] mb-2" />
                        <span className="text-sm font-medium text-gray-700">Payment Settings</span>
                    </Link>
                    <Link href="/admin/products" className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <Package className="w-8 h-8 text-[#2D6A4F] mb-2" />
                        <span className="text-sm font-medium text-gray-700">Add Product</span>
                    </Link>
                    <Link href="/admin/vendors" className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <Users className="w-8 h-8 text-[#2D6A4F] mb-2" />
                        <span className="text-sm font-medium text-gray-700">Manage Vendors</span>
                    </Link>
                    <Link href="/admin/orders" className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <ShoppingCart className="w-8 h-8 text-[#2D6A4F] mb-2" />
                        <span className="text-sm font-medium text-gray-700">View Orders</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}

