"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle, Package, TrendingUp, Users, ArrowRight } from "lucide-react";
import { UGANDA_DISTRICTS } from "@/lib/data";

const BENEFITS = [
  { icon: Users, title: "Reach 25,000+ buyers", desc: "Access Uganda's largest network of builders and contractors" },
  { icon: Package, title: "Easy product listing", desc: "Upload products in minutes with our simple dashboard" },
  { icon: TrendingUp, title: "Grow your business", desc: "Track orders, revenue and customer insights in real-time" },
];

export default function SupplierRegisterPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    email: "",
    phone: "",
    password: "",
    district: "",
    address: "",
    businessType: "",
    description: "",
    tin: "",
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-[#1a2332] py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-yellow-400 text-[#1a2332] text-xs font-black px-4 py-1.5 rounded-full mb-4">
            FOR SUPPLIERS
          </div>
          <h1 className="text-3xl font-black text-white mb-3">
            Start Selling on BuildMart Uganda
          </h1>
          <p className="text-gray-400 text-lg">
            Join 500+ suppliers reaching thousands of builders across Uganda
          </p>

          <div className="grid grid-cols-3 gap-6 mt-8">
            {BENEFITS.map((b) => (
              <div key={b.title} className="text-center">
                <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <b.icon size={22} className="text-yellow-400" />
                </div>
                <div className="text-white font-bold text-sm">{b.title}</div>
                <div className="text-gray-400 text-xs mt-1">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* Progress */}
        {step < 3 && (
          <div className="flex items-center gap-3 mb-8">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-3 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black ${
                  step >= s ? "bg-yellow-400 text-[#1a2332]" : "bg-gray-200 text-gray-500"
                }`}>
                  {step > s ? <CheckCircle size={16} /> : s}
                </div>
                <div className="text-sm font-semibold text-gray-600">
                  {s === 1 ? "Business Details" : "Account Setup"}
                </div>
                {s < 2 && <div className={`flex-1 h-0.5 ${step > s ? "bg-yellow-400" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <h2 className="text-xl font-black text-[#1a2332] mb-6">Business Details</h2>
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Business Name *</label>
                <input
                  type="text"
                  value={form.businessName}
                  onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                  placeholder="e.g. Kampala Building Supplies Ltd"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Business Type *</label>
                <select
                  value={form.businessType}
                  onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                >
                  <option value="">Select type</option>
                  <option>Manufacturer</option>
                  <option>Wholesaler / Distributor</option>
                  <option>Retailer</option>
                  <option>Hardware Shop</option>
                  <option>Building Materials Dealer</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-[#1a2332] block mb-1.5">District *</label>
                  <select
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                  >
                    <option value="">Select district</option>
                    {UGANDA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-bold text-[#1a2332] block mb-1.5">TIN Number</label>
                  <input
                    type="text"
                    value={form.tin}
                    onChange={(e) => setForm({ ...form, tin: e.target.value })}
                    placeholder="Optional"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Business Address *</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="e.g. Plot 45, Kampala Road, Kampala"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Business Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Tell buyers about your business and what you supply..."
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 resize-none"
                />
              </div>

              <button type="submit" className="btn-yellow w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2">
                Continue <ArrowRight size={16} />
              </button>
            </form>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <h2 className="text-xl font-black text-[#1a2332] mb-6">Account Setup</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Owner / Contact Name *</label>
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                  placeholder="Your full name"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Email Address *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="business@example.com"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+256 700 000 000"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
              <div>
                <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Password *</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min. 8 characters"
                  required
                  minLength={8}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
              <div className="flex items-start gap-2">
                <input type="checkbox" required className="accent-yellow-400 w-4 h-4 mt-0.5" />
                <span className="text-xs text-gray-600">
                  I agree to the <Link href="/terms" className="text-yellow-600 font-semibold">Supplier Terms</Link> and <Link href="/privacy" className="text-yellow-600 font-semibold">Privacy Policy</Link>
                </span>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50">
                  Back
                </button>
                <button type="submit" disabled={loading} className="flex-1 btn-yellow py-3 rounded-xl font-bold text-sm disabled:opacity-70">
                  {loading ? "Creating account..." : "Create Supplier Account"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 3 - Success */}
        {step === 3 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h2 className="text-2xl font-black text-[#1a2332] mb-2">Application Submitted!</h2>
            <p className="text-gray-500 mb-6">
              We&apos;ll review your application and get back to you within 24 hours. 
              Once approved, you can start listing your products.
            </p>
            <Link href="/supplier/dashboard" className="btn-yellow px-8 py-3 rounded-xl font-bold inline-block">
              Go to Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
