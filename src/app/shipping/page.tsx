import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ShippingPolicy() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header Banner */}
            <div className="bg-[#1B4332] py-16">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white font-serif">Shipping and Delivery Policy</h1>
                    <p className="text-white/60 mt-2">Last Updated: January 11, 2026</p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="prose prose-lg prose-gray max-w-none">

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Definitions</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">For the purposes of this Policy:</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-2">
                            <li><strong>"Company"</strong> refers to NOVA URBAN PRIVATE LIMITED, a private limited company incorporated under the Companies Act, 2013.</li>
                            <li><strong>"Goods"</strong> refers to the items offered for sale on the Service (including apparel, lifestyle products, and consumer goods).</li>
                            <li><strong>"Orders"</strong> means a request by You to purchase Goods from Us.</li>
                            <li><strong>"Service"</strong> refers to the Website/Platform.</li>
                            <li><strong>"You"</strong> means the individual accessing the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service.</li>
                        </ul>
                    </section>

                    <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-xl p-6 mb-10">
                        <h3 className="text-xl font-bold text-[#1B4332] mb-2">Domestic Shipping Policy</h3>
                        <p className="text-[#2D6A4F]">We ship across India with standard delivery times of 5-7 working days.</p>
                    </div>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">1. Shipment Processing Times</h2>
                        <p className="text-gray-600 leading-relaxed">
                            All Orders are processed within <strong>1-2 business days</strong>. Orders are not shipped or delivered on Sundays or Public Holidays.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery. If there will be a significant delay in the shipment of Your Order, we will contact You via email or telephone.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">2. Shipping Rates & Delivery Estimates</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Shipping charges for Your Orders will be calculated and displayed at checkout.
                        </p>
                        <div className="bg-[#F8F9FA] p-4 rounded-lg border border-gray-100 mt-4 space-y-2">
                            <p className="text-gray-700"><strong>Standard Shipping:</strong> We use reputed third-party delivery partners for our PAN India deliveries.</p>
                            <p className="text-gray-700"><strong>Delivery Time:</strong> 5-7 working days across India.</p>
                            <p className="text-gray-700"><strong>Shipping Hub:</strong> We ship primarily from our registered hub in Bangalore, Karnataka.</p>
                            <p className="text-gray-700"><strong>Coverage:</strong> We deliver to serviceable pincodes across India as defined by our logistics partners.</p>
                        </div>
                        <p className="text-gray-500 text-sm mt-4">
                            Delivery delays can occasionally occur due to unforeseen circumstances or logistics partner delays.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">3. Shipment Confirmation & Order Tracking</h2>
                        <p className="text-gray-600 leading-relaxed">
                            You will receive a <strong>Shipment Confirmation Email</strong> once Your Order has shipped containing your tracking number(s). The tracking number will be active within 24 hours of shipping.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">4. Cash on Delivery (COD)</h2>
                        <p className="text-gray-600 leading-relaxed">
                            If Cash on Delivery is available for your location, it will be displayed as an option at checkout. If you choose this option, you will be required to pay the final invoice amount strictly in cash to the delivery partner at the time of delivery.
                        </p>
                    </section>

                    <div className="bg-[#FFF8E1] border border-[#FFE082] rounded-xl p-6 mb-10">
                        <h3 className="text-xl font-bold text-[#1B4332] mb-2">International Shipping Policy</h3>
                        <p className="text-[#F9A825]">We offer shipping to select international countries.</p>
                    </div>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">International Shipping</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We currently ship to select international countries. Shipping charges for your order will be calculated and displayed at checkout based on the weight of the package and the destination country.
                        </p>
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
                            <p className="text-amber-800 text-sm">
                                <strong>Customs, Duties, and Taxes:</strong> NOVA URBAN PRIVATE LIMITED is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping (tariffs, taxes, etc.) are the responsibility of the customer.
                            </p>
                        </div>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Damages & Issues</h2>
                        <p className="text-gray-600 leading-relaxed">
                            NOVA URBAN PRIVATE LIMITED is not liable for any products damaged or lost during shipping. However, if You received Your Order damaged, please contact us immediately to file a claim.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Procedure:</strong> Please save all packaging materials and damaged goods before filing a claim. Photographs of the damaged package and product will be required to be submitted for resolution.
                        </p>
                    </section>

                    <section className="mb-10 bg-[#F8F9FA] p-6 rounded-xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Registered Office Address</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            For any official communication or returns (if applicable as per Return Policy), our registered office is:
                        </p>
                        <div className="text-gray-700">
                            <p className="font-semibold">NOVA URBAN PRIVATE LIMITED</p>
                            <p>4th Floor, Om Chambers, 648/A, 1st Stage,<br />Indiranagar, Bangalore, Karnataka, 560038</p>
                            <p className="mt-2 text-sm text-gray-500">Udyam Registration: UDYAM-KR-03-0632514</p>
                        </div>
                    </section>

                    <section className="mb-10 bg-[#E8F5E9] p-6 rounded-xl border border-[#C8E6C9]">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Contact Us</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            If you have any questions about this Shipping Policy, You can contact us:
                        </p>
                        <div className="text-gray-700">
                            <p>Email: <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline">Novaurbanprivatelimited@gmail.com</a></p>
                            <p>Phone: <a href="tel:+919964163551" className="text-[#2D6A4F] hover:underline">+91 9964163551</a></p>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
