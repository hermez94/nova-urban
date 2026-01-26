import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsAndConditions() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header Banner */}
            <div className="bg-[#1B4332] py-16">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-4 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white font-serif">Terms and Conditions</h1>
                    <p className="text-white/60 mt-2">Last Updated: January 11, 2026</p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="prose prose-lg prose-gray max-w-none">

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Overview</h2>
                        <p className="text-gray-600 leading-relaxed">
                            This website is operated by NOVA URBAN PRIVATE LIMITED. Throughout the site, the terms "we", "us", and "our" refer to NOVA URBAN PRIVATE LIMITED. We offer this website, including all information, tools, and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies, and notices stated here.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            By visiting our site and/or purchasing something from us, you engage in our "Service" and agree to be bound by the following terms and conditions ("Terms of Service", "Terms"), including those additional terms and conditions and policies referenced herein and/or available by hyperlink.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 1 - Online Store & Marketplace Terms</h2>
                        <p className="text-gray-600 leading-relaxed">
                            By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws). A breach or violation of any of the Terms will result in an immediate termination of your Services.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 2 - General Conditions</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We reserve the right to refuse service to anyone for any reason at any time. You understand that your content (not including credit card information), may be transferred unencrypted and involve (a) transmissions over various networks; and (b) changes to conform and adapt to technical requirements of connecting networks or devices. Credit card information is always encrypted during transfer over networks.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 3 - Accuracy, Completeness and Timeliness of Information</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We are not responsible if information made available on this site is not accurate, complete, or current. The material on this site is provided for general information only and should not be relied upon or used as the sole basis for making decisions.
                        </p>
                        <p className="text-gray-600 leading-relaxed mt-4">
                            <strong>Marketplace Disclaimer:</strong> While we verify our sellers (Vendor Onboarding), Nova Urban Private Limited acts as a platform for third-party sellers for certain products. We do not warrant that the quality of any products, services, information, or other material purchased or obtained by you will meet your expectations.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 4 - Modifications to the Service and Prices</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Prices for our products are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 5 - Products or Services</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Certain products or services may be available exclusively online through the website. These products or services may have limited quantities and are subject to return or exchange only according to our Return Policy. We have made every effort to display as accurately as possible the colors and images of our products that appear at the store.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 6 - Accuracy of Billing and Account Information</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We reserve the right to refuse any order you place with us. You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store. You agree to promptly update your account and other information, including your email address and credit card numbers and expiration dates.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 7 - Optional Tools & Third-Party Links</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We may provide you with access to third-party tools over which we neither monitor nor have any control nor input. Third-party links on this site may direct you to third-party websites that are not affiliated with us. We are not responsible for examining or evaluating the content or accuracy of third-party materials or websites.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 8 - User Comments, Feedback and Other Submissions</h2>
                        <p className="text-gray-600 leading-relaxed">
                            If, at our request, you send certain specific submissions or without a request from us you send creative ideas, suggestions, proposals, plans, or other materials (collectively, 'comments'), you agree that we may, at any time, without restriction, edit, copy, publish, distribute, translate and otherwise use in any medium any comments that you forward to us.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 9 - Personal Information</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Your submission of personal information through the store is governed by our <Link href="/privacy-policy" className="text-[#2D6A4F] hover:underline">Privacy Policy</Link>.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 10 - Errors, Inaccuracies and Omissions</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Occasionally there may be information on our site that contains typographical errors, inaccuracies, or omissions. We reserve the right to correct any errors, inaccuracies, or omissions, and to change or update information or cancel orders at any time without prior notice.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 11 - Prohibited Uses</h2>
                        <p className="text-gray-600 leading-relaxed">
                            You are prohibited from using the site or its content: for any unlawful purpose; to solicit others to perform unlawful acts; to violate any regulations, rules, laws, or ordinances; to infringe upon intellectual property rights; to harass, abuse, insult, harm, defame, or discriminate; to submit false or misleading information; or to upload malicious code.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 12 - Disclaimer of Warranties; Limitation of Liability</h2>
                        <p className="text-gray-600 leading-relaxed">
                            We do not guarantee, represent or warrant that your use of our service will be uninterrupted, timely, secure, or error-free. In no case shall NOVA URBAN PRIVATE LIMITED, our directors, officers, employees, affiliates, agents, contractors, or suppliers be liable for any injury, loss, claim, or any damages of any kind arising from your use of any of the service or any products.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 13 - Indemnification</h2>
                        <p className="text-gray-600 leading-relaxed">
                            You agree to indemnify, defend and hold harmless NOVA URBAN PRIVATE LIMITED and our parent, subsidiaries, affiliates, partners, officers, directors, agents, contractors, licensors, service providers, subcontractors, suppliers, interns, and employees, harmless from any claim or demand made by any third-party due to or arising out of your breach of these Terms of Service.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 14 - Severability</h2>
                        <p className="text-gray-600 leading-relaxed">
                            In the event that any provision of these Terms of Service is determined to be unlawful, void, or unenforceable, such provision shall nonetheless be enforceable to the fullest extent permitted by applicable law.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 15 - Governing Law</h2>
                        <p className="text-gray-600 leading-relaxed">
                            These Terms of Service shall be governed by and construed in accordance with the laws of India, and specifically subject to the jurisdiction of the courts in Bengaluru, Karnataka.
                        </p>
                    </section>

                    <section className="mb-10">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 16 - Changes to Terms of Service</h2>
                        <p className="text-gray-600 leading-relaxed">
                            You can review the most current version of the Terms of Service at any time at this page. We reserve the right, at our sole discretion, to update, change, or replace any part of these Terms of Service by posting updates and changes to our website.
                        </p>
                    </section>

                    <section className="mb-10 bg-[#F8F9FA] p-6 rounded-xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Section 17 - Contact Information</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Questions about the Terms of Service should be sent to us at:
                        </p>
                        <div className="text-gray-700">
                            <p className="font-semibold">NOVA URBAN PRIVATE LIMITED</p>
                            <p>Email: <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline">Novaurbanprivatelimited@gmail.com</a></p>
                            <p>Phone: <a href="tel:+919964163551" className="text-[#2D6A4F] hover:underline">+91 9964163551</a></p>
                            <p className="mt-2">4th Floor, Om Chambers, 648/A, 1st Stage,<br />Indiranagar, Bangalore, Karnataka, 560038</p>
                            <p className="mt-2 text-sm text-gray-500">Udyam Registration: UDYAM-KR-03-0632514</p>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
