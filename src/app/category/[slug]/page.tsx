"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, SlidersHorizontal, Grid, List, ChevronDown } from "lucide-react";
import { CATEGORIES, FEATURED_PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/products/ProductCard";

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = CATEGORIES.find((c) => c.slug === params.slug) || CATEGORIES[0];
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 5000000]);

  const products = FEATURED_PRODUCTS;

  const sortOptions = [
    { value: "popular", label: "Most Popular" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "newest", label: "Newest First" },
    { value: "rating", label: "Highest Rated" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Category hero */}
      <div className="bg-[#1a2332] py-10">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <Link href="/" className="hover:text-yellow-400">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">{category.name}</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="text-5xl">{category.icon}</div>
            <div>
              <h1 className="text-3xl font-black text-white">{category.name}</h1>
              <p className="text-gray-400 mt-1">{category.description}</p>
            </div>
          </div>

      {/* Subcategory pills — scrollable on mobile */}
          <div className="flex flex-nowrap gap-2 mt-5 overflow-x-auto pb-1 -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap">
            <button className="bg-yellow-400 text-[#1a2332] px-4 py-1.5 rounded-full text-sm font-bold shrink-0">
              All
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub}
                className="bg-white/10 text-white hover:bg-yellow-400 hover:text-[#1a2332] px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Sidebar filters */}
          <aside className={`w-64 shrink-0 ${filtersOpen ? "block" : "hidden"} lg:block`}>
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-24">
              <h3 className="font-black text-[#1a2332] mb-4">Filters</h3>

              {/* Price range */}
              <div className="mb-5">
                <h4 className="font-bold text-sm text-[#1a2332] mb-3">Price Range (UGX)</h4>
                <div className="space-y-2">
                  {[
                    "Under 50,000",
                    "50,000 - 200,000",
                    "200,000 - 500,000",
                    "500,000 - 1,000,000",
                    "Over 1,000,000",
                  ].map((range) => (
                    <label key={range} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="accent-yellow-400 w-4 h-4" />
                      <span className="text-sm text-gray-700">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Supplier */}
              <div className="mb-5">
                <h4 className="font-bold text-sm text-[#1a2332] mb-3">Supplier</h4>
                <div className="space-y-2">
                  {["Kampala Building Supplies", "Steel Masters Uganda", "Nile Aggregates", "Timber World"].map((s) => (
                    <label key={s} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="accent-yellow-400 w-4 h-4" />
                      <span className="text-sm text-gray-700">{s}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="mb-5">
                <h4 className="font-bold text-sm text-[#1a2332] mb-3">Delivery Location</h4>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400">
                  <option>All Uganda</option>
                  <option>Kampala</option>
                  <option>Wakiso</option>
                  <option>Mukono</option>
                  <option>Jinja</option>
                  <option>Mbarara</option>
                </select>
              </div>

              {/* Rating */}
              <div>
                <h4 className="font-bold text-sm text-[#1a2332] mb-3">Minimum Rating</h4>
                <div className="space-y-2">
                  {[4, 3, 2].map((r) => (
                    <label key={r} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="rating" className="accent-yellow-400 w-4 h-4" />
                      <span className="text-sm text-gray-700">{"⭐".repeat(r)} & above</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full btn-yellow py-2.5 rounded-lg mt-5 text-sm font-bold">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 bg-white rounded-xl border border-gray-200 px-4 py-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setFiltersOpen(!filtersOpen)}
                  className="lg:hidden flex items-center gap-2 text-sm font-semibold text-[#1a2332] border border-gray-200 px-3 py-1.5 rounded-lg"
                >
                  <SlidersHorizontal size={16} />
                  Filters
                </button>
                <span className="text-sm text-gray-500">
                  <strong className="text-[#1a2332]">{products.length}</strong> products found
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none border border-gray-200 rounded-lg px-3 py-1.5 text-sm pr-8 focus:outline-none focus:border-yellow-400"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
                </div>

                {/* View toggle */}
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-yellow-400 text-[#1a2332]" : "text-gray-400 hover:bg-gray-50"}`}
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-yellow-400 text-[#1a2332]" : "text-gray-400 hover:bg-gray-50"}`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Product grid */}
            <div className={`grid gap-5 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  className={`w-9 h-9 rounded-lg text-sm font-bold transition-colors ${
                    page === 1
                      ? "bg-yellow-400 text-[#1a2332]"
                      : "bg-white border border-gray-200 text-gray-600 hover:border-yellow-400"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className="w-9 h-9 rounded-lg bg-white border border-gray-200 text-gray-600 hover:border-yellow-400 text-sm font-bold">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
