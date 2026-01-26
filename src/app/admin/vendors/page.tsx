
import { prisma } from '@/lib/prisma';
import AdminPageHeader from '@/components/admin/AdminPageHeader';
import { Users, Building2 } from 'lucide-react';

export default async function AdminVendorsPage() {
    const vendors = await prisma.vendor.findMany({
        include: {
            user: {
                select: { email: true, phone: true }
            },
            _count: {
                select: { products: true }
            }
        }
    });

    return (
        <div>
            <AdminPageHeader
                title="Vendors"
                description="Partnered stores and suppliers."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vendors.map((vendor) => (
                    <div key={vendor.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-purple-50 rounded-lg text-purple-600">
                                <Building2 className="w-6 h-6" />
                            </div>
                            <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded uppercase tracking-wider">
                                Active
                            </span>
                        </div>

                        <h3 className="text-lg font-bold text-[#1B4332] mb-1">{vendor.storeName}</h3>
                        <p className="text-sm text-gray-500 mb-4 h-10 overflow-hidden">{vendor.description}</p>

                        <div className="space-y-2 text-sm text-gray-600 border-t pt-4">
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span>{vendor.user.email}</span>
                            </div>
                            <div className="flex justify-between items-center mt-4">
                                <div className="text-center bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                                    <span className="block text-xl font-bold text-[#2D6A4F] leading-none">{vendor._count.products}</span>
                                    <span className="text-[10px] uppercase text-gray-400 font-semibold">Products</span>
                                </div>
                                <button className="text-sm font-medium text-[#2D6A4F] hover:underline">
                                    View Profile →
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
