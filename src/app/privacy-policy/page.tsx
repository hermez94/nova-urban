import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header Banner */}
            <div className="bg-[#1B4332] py-16">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white font-serif">Privacy Policy</h1>
                    <p className="text-white/60 mt-2">Last Updated: January 11, 2026</p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="prose prose-lg prose-gray max-w-none">

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 1 - What Do We Do With Your Information?</h2>
                        <p className="text-gray-600 leading-relaxed">
                            When you purchase something from our store, as part of the buying and selling process, we collect the personal information you give us such as your name, address, and email address.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            When you browse our store, we also automatically receive your computer's internet protocol (IP) address in order to provide us with information that helps us learn about your browser and operating system.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Email marketing (if applicable):</strong> With your permission, we may send you emails about our store, new products, and other updates.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 2 - Consent</h2>
                        <p className="text-gray-600 leading-relaxed">
                            <strong>How do you get my consent?</strong> When you provide us with personal information to complete a transaction, verify your credit card, place an order, arrange for a delivery, or return a purchase, we imply that you consent to our collecting it and using it for that specific reason only.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            If we ask for your personal information for a secondary reason, like marketing, we will either ask you directly for your expressed consent, or provide you with an opportunity to say no.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>How do I withdraw my consent?</strong> If after you opt-in, you change your mind, you may withdraw your consent for us to contact you at any time by contacting us at <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline">Novaurbanprivatelimited@gmail.com</a>.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 3 - Disclosure</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We may disclose your personal information if we are required by law to do so or if you violate our Terms of Service.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 4 - Data Storage & Security</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Your data is stored through our e-commerce platform's data storage, databases, and general applications. They store your data on a secure server behind a firewall.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Payment:</strong> If you choose a direct payment gateway to complete your purchase, then our payment processors store your credit card data. It is encrypted through the Payment Card Industry Data Security Standard (PCI-DSS). Your purchase transaction data is stored only as long as is necessary to complete your purchase transaction.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 5 - Third-Party Services</h2>
                        <p className="text-gray-600 leading-relaxed">
                            In general, the third-party providers used by us will only collect, use and disclose your information to the extent necessary to allow them to perform the services they provide to us.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            However, certain third-party service providers, such as payment gateways and other payment transaction processors, have their own privacy policies in respect to the information we are required to provide to them for your purchase-related transactions.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Jurisdiction:</strong> Remember that certain providers may be located in or have facilities that are located in a different jurisdiction than either you or us.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Links:</strong> When you click on links on our store, they may direct you away from our site. We are not responsible for the privacy practices of other sites.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 6 - Security</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To protect your personal information, we take reasonable precautions and follow industry best practices to make sure it is not inappropriately lost, misused, accessed, disclosed, altered, or destroyed.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            If you provide us with your credit card information, the information is encrypted using secure socket layer technology (SSL). We follow all PCI-DSS requirements and implement additional generally accepted industry standards.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 7 - Cookies</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            We use cookies to maintain your session and your cart. By using our site, you agree to the use of cookies.
                        </p>
                        <ul className="list-disc list-inside text-gray-600 space-y-2">
                            <li><strong>_session_id:</strong> unique token, sessional, allows us to store information about your session</li>
                            <li><strong>cart:</strong> unique token, persistent for 2 weeks, stores information about the contents of your cart</li>
                            <li><strong>_secure_session_id:</strong> unique token, sessional</li>
                            <li><strong>storefront_digest:</strong> unique token, indefinite</li>
                        </ul>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 8 - Age of Consent</h2>
                        <p className="text-gray-600 leading-relaxed">
                            By using this site, you represent that you are at least the age of majority in your state or province of residence, or that you are the age of majority and have given us your consent to allow any of your minor dependents to use this site.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 9 - Changes to This Privacy Policy</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We reserve the right to modify this privacy policy at any time, so please review it frequently. Changes and clarifications will take effect immediately upon their posting on the website.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            If our store is acquired or merged with another company, your information may be transferred to the new owners so that we may continue to sell products to you.
                        </p>
                    </section>

                    <section className="mb-10 bg-[#F8F9FA] p-6 rounded-xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Questions and Contact Information</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            If you would like to: access, correct, amend or delete any personal information we have about you, register a complaint, or simply want more information, contact our Privacy Compliance Officer at:
                        </p>
                        <div className="text-gray-700">
                            <p className="font-semibold">NOVA URBAN PRIVATE LIMITED</p>
                            <p>Email: <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline">Novaurbanprivatelimited@gmail.com</a></p>
                            <p>Phone: <a href="tel:+919964163551" className="text-[#2D6A4F] hover:underline">+91 9964163551</a></p>
                            <p className="mt-2">4th Floor, Om Chambers, 648/A, 1st Stage,<br />Indiranagar, Bangalore, Karnataka, 560038</p>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
