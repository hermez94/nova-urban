import Link from 'next/link';
import Image from 'next/image';
import { Leaf, Sparkles, Handshake, Users, Target, Heart } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header Banner */}
            <div className="bg-[#1B4332] py-16">
                <div className="container mx-auto px-4">
                    <nav className="text-sm text-white/60 mb-4">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">About Us</span>
                    </nav>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white font-serif">About Nova Urban</h1>
                    <p className="text-white/60 mt-2">Our story, mission, and values</p>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-16">

                {/* Hero Section */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <h2 className="text-3xl font-bold text-[#1B4332] font-serif mb-6">
                            Premium Quality, <br />Honest Prices
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Nova Urban was born from a simple belief: everyone deserves access to premium quality dry fruits, nuts, and spices without paying premium prices. We work directly with farmers and trusted suppliers to bring you the freshest products at honest prices.
                        </p>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Based in the heart of Bangalore, we've spent years building relationships with farmers across India and around the world to source the finest organic produce. Every product that reaches your doorstep has been handpicked and quality-checked to meet our exacting standards.
                        </p>
                        <div className="flex gap-8">
                            <div>
                                <div className="text-3xl font-bold text-[#2D6A4F]">500+</div>
                                <div className="text-sm text-gray-500">Happy Customers</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-[#2D6A4F]">50+</div>
                                <div className="text-sm text-gray-500">Products</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-[#2D6A4F]">100%</div>
                                <div className="text-sm text-gray-500">Organic</div>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden">
                        <Image
                            src="/images/premium_dried_almond_44dc30c8.jpg"
                            alt="About Nova Urban"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Values */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-[#1B4332] font-serif text-center mb-10">Our Values</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { icon: Leaf, title: "100% Organic", desc: "We source only certified organic products with zero chemicals or preservatives.", color: "bg-[#E8F5E9] text-[#2D6A4F]" },
                            { icon: Sparkles, title: "Premium Quality", desc: "Every product is handpicked and quality-checked for exceptional taste.", color: "bg-[#FFF8E1] text-[#F9A825]" },
                            { icon: Handshake, title: "Fair Trade", desc: "We support farmers with fair prices and sustainable practices.", color: "bg-[#E3F2FD] text-[#1976D2]" },
                        ].map((value, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow group text-center">
                                <div className={`w-16 h-16 ${value.color} rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                                    <value.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-[#1B4332] mb-2">{value.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mission */}
                <div className="bg-[#FFF8E1] rounded-2xl p-10 lg:p-16 text-center mb-20">
                    <h2 className="text-2xl lg:text-3xl font-bold font-serif text-[#1B4332] mb-4">
                        The Nova Urban Promise
                        <div className="w-16 h-1 bg-[#2D6A4F] mx-auto mt-3"></div>
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed italic max-w-2xl mx-auto">
                        "We believe that good food shouldn't be a luxury. That's why we've spent years building relationships with farmers to bring you the freshest harvest at honest prices. Every product we sell is a testament to our commitment to quality, sustainability, and your health."
                    </p>
                </div>

                {/* Why Choose Us */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-[#1B4332] font-serif text-center mb-10">Why Choose Nova Urban?</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Target, title: "Direct Sourcing", desc: "Direct from farms to your doorstep" },
                            { icon: Heart, title: "Health First", desc: "No additives or preservatives" },
                            { icon: Users, title: "Customer Love", desc: "500+ happy customers" },
                            { icon: Leaf, title: "Eco-Friendly", desc: "Sustainable packaging" },
                        ].map((item, idx) => (
                            <div key={idx} className="text-center p-6">
                                <div className="w-14 h-14 bg-[#E8F5E9] text-[#2D6A4F] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold text-[#1B4332] mb-2">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-[#1B4332] font-serif mb-4">Ready to Experience Premium Quality?</h2>
                    <p className="text-gray-500 mb-6">Browse our collection and taste the difference.</p>
                    <Link
                        href="/shop"
                        className="inline-block bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg"
                    >
                        Shop Now
                    </Link>
                </div>

            </div>
        </div>
    );
}
