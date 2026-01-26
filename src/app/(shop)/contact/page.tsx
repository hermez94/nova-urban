import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header Banner */}
            <div className="bg-[#1B4332] py-16">
                <div className="container mx-auto px-4">
                    <nav className="text-sm text-white/60 mb-4">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">Contact</span>
                    </nav>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white font-serif">Contact Us</h1>
                    <p className="text-white/60 mt-2">We'd love to hear from you</p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid lg:grid-cols-2 gap-12">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-6">Get in Touch</h2>
                        <p className="text-gray-600 mb-8">
                            Have questions about our products or need assistance with an order? We're here to help! Reach out to us through any of the channels below.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 p-4 bg-[#F8F9FA] rounded-xl">
                                <div className="w-12 h-12 bg-[#E8F5E9] text-[#2D6A4F] rounded-lg flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[#1B4332] mb-1">Office Address</h3>
                                    <p className="text-gray-600 text-sm">
                                        4th Floor, Om Chambers, 648/A<br />
                                        1st Stage, Indiranagar<br />
                                        Bangalore, Karnataka 560038
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-[#F8F9FA] rounded-xl">
                                <div className="w-12 h-12 bg-[#E8F5E9] text-[#2D6A4F] rounded-lg flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[#1B4332] mb-1">Email Us</h3>
                                    <a href="mailto:Novaurbanprivatelimited@gmail.com" className="text-[#2D6A4F] hover:underline text-sm">
                                        Novaurbanprivatelimited@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-[#F8F9FA] rounded-xl">
                                <div className="w-12 h-12 bg-[#E8F5E9] text-[#2D6A4F] rounded-lg flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[#1B4332] mb-1">Call Us</h3>
                                    <a href="tel:+919964163551" className="text-[#2D6A4F] hover:underline text-sm">
                                        +91 9964163551
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 bg-[#F8F9FA] rounded-xl">
                                <div className="w-12 h-12 bg-[#E8F5E9] text-[#2D6A4F] rounded-lg flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-[#1B4332] mb-1">Business Hours</h3>
                                    <p className="text-gray-600 text-sm">
                                        Monday - Saturday: 9:00 AM - 7:00 PM<br />
                                        Sunday: Closed
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* WhatsApp CTA */}
                        <div className="mt-8 p-6 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-[#25D366] text-white rounded-lg flex items-center justify-center">
                                    <MessageCircle className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-[#1B4332]">Quick Response on WhatsApp</h3>
                                    <p className="text-gray-600 text-sm">Get instant support via WhatsApp</p>
                                </div>
                                <a
                                    href="https://wa.me/919964163551"
                                    target="_blank"
                                    className="bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors"
                                >
                                    Chat Now
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-[#F8F9FA] p-8 rounded-2xl">
                        <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none transition-all"
                                        placeholder="John"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none transition-all"
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none transition-all"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none transition-all bg-white">
                                    <option>General Inquiry</option>
                                    <option>Order Support</option>
                                    <option>Product Question</option>
                                    <option>Bulk Order</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea
                                    rows={4}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2D6A4F] focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-[#2D6A4F] hover:bg-[#1B4332] text-white py-4 rounded-lg font-semibold transition-colors shadow-lg"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
}
