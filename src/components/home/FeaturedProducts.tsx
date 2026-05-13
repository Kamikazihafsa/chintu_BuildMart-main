"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { FEATURED_PRODUCTS } from "@/lib/data";

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("bestsellers");

  const tabs = [
    { id: "bestsellers", label: "🔥 Bestsellers" },
    { id: "new", label: "✨ New Arrivals" },
    { id: "deals", label: "💰 Best Deals" },
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center text-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-[#1a2332]">Shop Bestsellers</h2>
            <p className="text-gray-500 text-sm mt-1">Most ordered products this week</p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-white rounded-lg p-1 border border-gray-200 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-yellow-400 text-[#1a2332]"
                    : "text-gray-600 hover:text-[#1a2332]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 btn-navy px-8 py-3 rounded-lg text-sm"
          >
            View All Products
            <ChevronRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
