"use client";

import { useState } from "react";
import Link from "next/link";
import { Upload, Plus, X, ChevronLeft, Info } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

export default function NewProductPage() {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    category: "",
    subcategory: "",
    price: "",
    unit: "piece",
    stock: "",
    description: "",
    sku: "",
    brand: "",
    weight: "",
    dimensions: "",
  });

  const selectedCategory = CATEGORIES.find((c) => c.id === form.category);

  const units = ["piece", "bag", "ton", "kg", "meter", "roll", "sheet", "box", "litre", "bundle", "set"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/supplier/dashboard"
            className="flex items-center gap-1 text-gray-500 hover:text-[#1a2332] text-sm font-semibold"
          >
            <ChevronLeft size={16} />
            Dashboard
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-[#1a2332] font-bold">Add New Product</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main form */}
            <div className="lg:col-span-2 space-y-5">
              {/* Basic info */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="font-black text-[#1a2332] mb-5">Product Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Hima Portland Cement 50kg"
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">
                        Category <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value, subcategory: "" })}
                        required
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                      >
                        <option value="">Select category</option>
                        {CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Subcategory</label>
                      <select
                        value={form.subcategory}
                        onChange={(e) => setForm({ ...form, subcategory: e.target.value })}
                        disabled={!selectedCategory}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 disabled:bg-gray-50 disabled:text-gray-400"
                      >
                        <option value="">Select subcategory</option>
                        {selectedCategory?.subcategories.map((sub) => (
                          <option key={sub} value={sub}>{sub}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Brand / Manufacturer</label>
                    <input
                      type="text"
                      value={form.brand}
                      onChange={(e) => setForm({ ...form, brand: e.target.value })}
                      placeholder="e.g. Hima Cement, Roofings Group"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Describe your product in detail — specifications, uses, quality standards..."
                      required
                      rows={5}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 resize-none"
                    />
                    <div className="text-xs text-gray-400 mt-1">{form.description.length}/1000 characters</div>
                  </div>
                </div>
              </div>

              {/* Pricing & Stock */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="font-black text-[#1a2332] mb-5">Pricing & Stock</h2>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">
                      Price (UGX) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-semibold">UGX</span>
                      <input
                        type="number"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        placeholder="0"
                        required
                        min="0"
                        className="w-full pl-14 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Unit</label>
                    <select
                      value={form.unit}
                      onChange={(e) => setForm({ ...form, unit: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    >
                      {units.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Stock Quantity</label>
                    <input
                      type="number"
                      value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })}
                      placeholder="0"
                      min="0"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">SKU</label>
                    <input
                      type="text"
                      value={form.sku}
                      onChange={(e) => setForm({ ...form, sku: e.target.value })}
                      placeholder="e.g. CEM-001"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="font-black text-[#1a2332] mb-5">Specifications</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Weight</label>
                    <input
                      type="text"
                      value={form.weight}
                      onChange={(e) => setForm({ ...form, weight: e.target.value })}
                      placeholder="e.g. 50kg"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Dimensions</label>
                    <input
                      type="text"
                      value={form.dimensions}
                      onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                      placeholder="e.g. 2440 x 1220 x 18mm"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Images */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="font-black text-[#1a2332] mb-4">Product Images</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-yellow-400 transition-colors cursor-pointer">
                  <Upload size={32} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-600">Drop images here</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB each</p>
                  <button type="button" className="mt-3 btn-yellow px-4 py-2 rounded-lg text-xs font-bold">
                    Browse Files
                  </button>
                </div>
                <div className="flex items-start gap-2 mt-3 text-xs text-gray-500">
                  <Info size={12} className="shrink-0 mt-0.5" />
                  <span>Add at least 3 clear photos. First image will be the main product image.</span>
                </div>
              </div>

              {/* Publish */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="font-black text-[#1a2332] mb-4">Publish</h3>
                <div className="space-y-3 mb-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="status" value="active" defaultChecked className="accent-yellow-400" />
                    <div>
                      <div className="text-sm font-bold text-[#1a2332]">Active</div>
                      <div className="text-xs text-gray-500">Visible to buyers immediately</div>
                    </div>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="status" value="draft" className="accent-yellow-400" />
                    <div>
                      <div className="text-sm font-bold text-[#1a2332]">Draft</div>
                      <div className="text-xs text-gray-500">Save for later, not visible yet</div>
                    </div>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-yellow w-full py-3 rounded-xl font-bold text-sm disabled:opacity-70"
                >
                  {loading ? "Publishing..." : "Publish Product"}
                </button>
                <button
                  type="button"
                  className="w-full py-3 rounded-xl font-bold text-sm border border-gray-200 text-gray-600 hover:bg-gray-50 mt-2"
                >
                  Save as Draft
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
