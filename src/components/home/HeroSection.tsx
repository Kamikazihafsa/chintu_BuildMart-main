"use client";

import Link from "next/link";
import { ArrowRight, Truck, Shield, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Full-width background image banner */}
      <div
        className="relative w-full h-[520px] md:h-[580px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#1a2332]/80" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 rounded-full px-3 py-1.5 mb-5">
            <Star size={12} className="text-yellow-400 fill-current shrink-0" />
            <span className="text-yellow-400 text-xs sm:text-sm font-semibold">
              Uganda&apos;s #1 Building Materials Marketplace
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-4 max-w-3xl">
            THE SMARTER WAY TO{" "}
            <span className="text-yellow-400">BUY BUILDING MATERIALS</span>
          </h1>

          {/* Subheading */}
          <p className="text-gray-300 text-base md:text-lg mb-8 max-w-lg leading-relaxed">
            Fair prices and reliable delivery from a network of trusted local
            suppliers across Uganda.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <Link
              href="/products"
              className="btn-yellow w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
            <Link
              href="/how-it-works"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-base border-2 border-white/30 text-white hover:bg-white/10 transition-colors text-center"
            >
              How It Works
            </Link>
          </div>
        </div>
      </div>

      {/* Trust strip below banner */}
      <div className="bg-yellow-400 py-3">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:flex md:flex-wrap items-center justify-center gap-3 md:gap-8 text-[#1a2332] text-xs sm:text-sm font-bold">
            <div className="flex items-center gap-1.5">
              <Star size={13} className="fill-current shrink-0" />
              <span>5,000+ happy customers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck size={13} className="shrink-0" />
              <span>Fast delivery Uganda</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Shield size={13} className="shrink-0" />
              <span>500+ Verified Suppliers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>💰</span>
              <span>Transparent pricing</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3 feature cards — compact, below the banner */}
      <div className="bg-[#1a2332] py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-4 bg-[#243044] rounded-xl p-5 border border-[#2d3f55]">
              <div className="text-3xl shrink-0">🏪</div>
              <div>
                <div className="text-white font-black text-sm uppercase">
                  One Network of Suppliers
                </div>
                <div className="text-gray-400 text-xs mt-0.5">
                  500+ verified suppliers, one account
                </div>
                <Link
                  href="/supplier-map"
                  className="text-yellow-400 text-xs font-bold flex items-center gap-1 mt-1.5 hover:gap-2 transition-all"
                >
                  View Supplier Map <ArrowRight size={11} />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#243044] rounded-xl p-5 border border-[#2d3f55]">
              <div className="text-3xl shrink-0">🚚</div>
              <div>
                <div className="text-white font-black text-sm uppercase">
                  Named Day Delivery
                </div>
                <div className="text-gray-400 text-xs mt-0.5">
                  Pick your delivery date at checkout
                </div>
                <Link
                  href="/how-it-works"
                  className="text-yellow-400 text-xs font-bold flex items-center gap-1 mt-1.5 hover:gap-2 transition-all"
                >
                  How Delivery Works <ArrowRight size={11} />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#243044] rounded-xl p-5 border border-[#2d3f55]">
              <div className="text-3xl shrink-0">💰</div>
              <div>
                <div className="text-white font-black text-sm uppercase">
                  Fair Prices. No Haggling
                </div>
                <div className="text-gray-400 text-xs mt-0.5">
                  Transparent, market-informed pricing
                </div>
                <Link
                  href="/why-choose-us"
                  className="text-yellow-400 text-xs font-bold flex items-center gap-1 mt-1.5 hover:gap-2 transition-all"
                >
                  How Pricing Works <ArrowRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
