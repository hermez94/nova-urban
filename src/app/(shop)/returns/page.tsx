import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ReturnRefundPolicy() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header Banner */}
            <div className="bg-[#1B4332] py-16">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white font-serif">Return & Refund Policy</h1>
                    <p className="text-white/60 mt-2">Last Updated: January 11, 2026</p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="prose prose-lg prose-gray max-w-none">

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">1. Returns</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Our policy generally lasts 30 days for non-perishable items. If 30 days have gone by since your purchase, unfortunately, we cannot offer you a refund or exchange.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Eligibility:</strong> To be eligible for a return, your item must be unused and in the same condition that you received it. It must also be in the original packaging with all tags intact.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Perishable Goods (Food/Vegetables):</strong> Due to the nature of our business (retail sale of food), perishable goods cannot be returned unless they are received in a damaged or defective condition.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Proof:</strong> To complete your return, we require a receipt or proof of purchase.
                        </p>
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4">
                            <p className="text-amber-800 text-sm">
                                ⚠️ Please do not send your purchase back to the manufacturer/seller without initiating a return request with us first.
                            </p>
                        </div>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">2. Refunds (if applicable)</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Once your return is received and inspected at our registered facility, we will send you an email to notify you that we have received your returned item. We will also notify you of the approval or rejection of your refund.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            If you are approved, then your refund will be processed, and a credit will automatically be applied to your credit card or original method of payment within <strong>5-7 working days</strong>.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Cash on Delivery (COD):</strong> If you have made payment through the Cash on Delivery method, we will require your bank account details to transfer the refund directly to your bank account.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">3. Late or Missing Refunds</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">If you haven't received a refund yet:</p>
                        <ol className="list-decimal list-inside text-gray-600 space-y-2">
                            <li>First, check your bank account again.</li>
                            <li>Then contact your credit card company; it may take some time before your refund is officially posted.</li>
                            <li>Next, contact your bank. There is often some processing time before a refund is posted.</li>
                            <li>If you've done all of this and still have not received your refund, please contact us at <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline">Novaurbanprivatelimited@gmail.com</a>.</li>
                        </ol>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">4. Sale Items</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Only regular-priced items may be refunded. Unfortunately, sale items cannot be refunded unless they are defective.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">5. Exchanges</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We only replace items if they are defective, damaged, or if the wrong item was delivered. If you need to exchange it for the same item, send us an email at <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline">Novaurbanprivatelimited@gmail.com</a> and send your item to our registered address below.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">6. Cancellation Policy</h2>
                        <p className="text-gray-600 leading-relaxed">
                            You may cancel your order at any time within <strong>12 hours</strong> of placing the order with us, provided the order has not already been dispatched. Kindly email your cancellation request to <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline">Novaurbanprivatelimited@gmail.com</a> with the reason for cancellation.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            If the duration exceeds 12 hours, we will evaluate any request on a case-by-case basis.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">7. Shipping for Returns</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            To return your product, you should mail your product to our registered office:
                        </p>
                        <div className="bg-[#F8F9FA] p-4 rounded-lg border border-gray-100 mb-4">
                            <p className="font-semibold text-gray-700">NOVA URBAN PRIVATE LIMITED</p>
                            <p className="text-gray-600">4th Floor, Om Chambers, 648/A, 1st Stage,<br />Indiranagar, Bangalore, Karnataka, 560038</p>
                            <p className="text-gray-600">Ph: +91 9964163551</p>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                            <strong>Costs:</strong> You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping may be deducted from your refund depending on the nature of the return.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Tracking:</strong> If you are shipping an item over Rs. 500, you should consider using a trackable shipping service or purchasing shipping insurance. We do not guarantee that we will receive your returned item.
                        </p>
                    </section>

                    <section className="mb-10 bg-[#F8F9FA] p-6 rounded-xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Contact Us</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            For any questions regarding returns or refunds, please contact us:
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
