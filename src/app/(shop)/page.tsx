
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Leaf, Sparkles, Handshake, ShoppingCart, ArrowRight, Eye } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import ProductModal from '@/components/product/ProductModal';

// Products for homepage (showing only 8)
const FEATURED_PRODUCTS = [
  { id: '1', name: 'Ajwa Al Saudi', weight: '500g', price: 1200, category: 'Dates', image: '/images/organic_dates,_medjo_14b6cbba.jpg' },
  { id: '2', name: 'Medjool Jordan', weight: '500g', price: 850, category: 'Dates', image: '/images/organic_dates,_medjo_b01596bb.jpg' },
  { id: '5', name: 'Premium California Almonds', weight: '500g', price: 599, category: 'Nuts', image: '/images/premium_dried_almond_44dc30c8.jpg' },
  { id: '6', name: 'Roasted Pistachios', weight: '250g', price: 650, category: 'Nuts', image: '/images/premium_dried_almond_72b4e032.jpg' },
  { id: '11', name: 'Dried Cranberries', weight: '200g', price: 320, category: 'Dry Fruits & Berries', image: '/images/dried_cranberries,_b_d48e6d1a.jpg' },
  { id: '15', name: 'Pumpkin Seeds', weight: '200g', price: 280, category: 'Seeds', image: '/images/organic_seeds,_pumpk_3580461e.jpg' },
  { id: '19', name: 'Kashmiri Saffron', weight: '1g', price: 450, category: 'Spices', image: '/images/premium_spices,_kash_27396d62.jpg' },
  { id: '23', name: 'Dark Chocolate Almonds', weight: '200g', price: 420, category: 'Chocolates', image: '/images/premium_organic_choc_edb980de.jpg' },
];

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  weight: string;
};

export default function Home() {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-16 lg:pt-28 lg:pb-24 overflow-hidden">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#E8F5E9] text-[#2D6A4F] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-[#C8E6C9]">
              <Leaf className="w-4 h-4" /> 100% Organic & Natural
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-[#1B4332] leading-[1.1] font-serif">
              Premium <br />
              Dry Fruits & <br />
              <span className="relative inline-block">
                Groceries.
                <svg className="absolute w-full h-2 -bottom-1 left-0 text-[#FFD54F]" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="6" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-lg text-gray-500 max-w-md leading-relaxed">
              Experience the finest quality dry fruits, nuts, and authentic spices – handpicked from around the world and delivered fresh to your doorstep.
            </p>
            <div className="flex gap-4 pt-2">
              <Link href="/shop" className="bg-[#2D6A4F] hover:bg-[#1B4332] text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2">
                Shop Now
              </Link>
              <Link href="/about" className="px-8 py-4 rounded-full font-semibold text-gray-600 hover:text-[#2D6A4F] transition-colors border border-gray-200 hover:border-[#2D6A4F]">
                Learn More
              </Link>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-[3/4] bg-gray-100 rounded-[2rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
              <Image
                src="/images/premium_dried_almond_44dc30c8.jpg"
                alt="Premium Dry Fruits"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute bottom-8 -left-4 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-[#E8F5E9] p-2 rounded-lg text-[#2D6A4F]">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-[#1B4332] text-sm">Fresh Harvest</div>
                <div className="text-xs text-gray-500">Direct from farms</div>
              </div>
            </div>
            <div className="absolute top-8 -right-4 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3">
              <div className="bg-[#FFF8E1] p-2 rounded-lg text-[#F9A825]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-[#1B4332] text-sm">Premium Quality</div>
                <div className="text-xs text-gray-500">Grade A Certified</div>
              </div>
            </div>
          </div>

          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E8F5E9] rounded-full blur-3xl -z-0 translate-x-1/3 -translate-y-1/4 opacity-60"></div>
        </div>
      </section>

      {/* FEATURED PRODUCTS - Only 8 with See More */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-[#1B4332]">Featured Products</h2>
            <p className="text-gray-500 mt-2">Handpicked selection of our best sellers</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PRODUCTS.map(product => (
              <div key={product.id} className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div
                  className="relative aspect-square bg-[#FAFAFA] rounded-xl overflow-hidden mb-4 cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#2D6A4F] border border-[#2D6A4F]/30">
                    {product.category}
                  </div>
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold text-[#1B4332]">
                      <Eye className="w-4 h-4" /> Quick View
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      className="w-full bg-[#2D6A4F] text-white py-3 rounded-lg font-semibold shadow-lg flex items-center justify-center gap-2 hover:bg-[#1B4332] transition-colors text-sm"
                    >
                      <ShoppingCart className="w-4 h-4" /> Add to Cart
                    </button>
                  </div>
                </div>

                <div className="cursor-pointer" onClick={() => setSelectedProduct(product)}>
                  <h3 className="font-semibold text-[#1B4332] leading-tight group-hover:text-[#2D6A4F] transition-colors mb-1">{product.name}</h3>
                  <div className="text-xs text-gray-400 font-medium mb-2">{product.weight}</div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase tracking-wider">Price</span>
                      <div className="text-lg font-bold text-[#1B4332]">₹{product.price}</div>
                    </div>
                    <div className="flex text-[#2D6A4F] gap-0.5">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* See More Button */}
          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#1B4332] hover:bg-[#2D6A4F] text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl group"
            >
              See All Products
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { icon: Leaf, title: "100% Organic", desc: "Sourced from certified organic farms with zero chemicals or preservatives.", color: "bg-[#E8F5E9] text-[#2D6A4F]" },
              { icon: Sparkles, title: "Premium Quality", desc: "Handpicked and graded for exceptional taste and freshness.", color: "bg-[#FFF8E1] text-[#F9A825]" },
              { icon: Handshake, title: "Fair Trade", desc: "Supporting farmers with fair prices and sustainable practices.", color: "bg-[#E3F2FD] text-[#1976D2]" }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-[#1B4332] mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#FFF8E1] rounded-2xl p-10 lg:p-16 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <h2 className="text-2xl lg:text-3xl font-bold font-serif text-[#1B4332]">
                The Nova Urban Promise
                <div className="w-16 h-1 bg-[#2D6A4F] mx-auto mt-3"></div>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed italic">
                "We believe that good food shouldn't be a luxury. That's why we've spent years building relationships with farmers to bring you the freshest harvest at honest prices."
              </p>
              <Link href="/about" className="inline-block mt-4 text-[#2D6A4F] font-semibold hover:underline">
                Learn More About Us →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold font-serif mb-10 text-[#1B4332]">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Priya Sharma", loc: "Indiranagar", text: "The quality of almonds and dates is unmatched. Best I've found in Bangalore!" },
              { name: "Rajesh Kumar", loc: "Koramangala", text: "Finally found authentic Kashmiri saffron. The aroma is incredible." },
              { name: "Ananya Reddy", loc: "Whitefield", text: "Super fast delivery and eco-friendly packaging. Highly recommend!" }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex justify-center text-[#2D6A4F] mb-4 gap-1">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{t.text}"</p>
                <div className="font-bold text-[#1B4332]">{t.name}</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest">{t.loc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
