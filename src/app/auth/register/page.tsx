"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, Phone } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [accountType, setAccountType] = useState<"customer" | "supplier">("customer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // 1. Create auth user
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          full_name: form.name,
          phone: form.phone,
          role: accountType,
        },
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    // 2. Insert profile row
    if (data.user) {
      await supabase.from("profiles").upsert({
        id: data.user.id,
        full_name: form.name,
        phone: form.phone,
        role: accountType,
      });
    }

    setLoading(false);
    setSuccess(true);

    // If supplier, redirect to supplier registration
    if (accountType === "supplier") {
      setTimeout(() => router.push("/supplier/register"), 2000);
    } else {
      setTimeout(() => router.push("/"), 2000);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-black text-[#1a2332] mb-2">Account Created!</h2>
          <p className="text-gray-500">
            {accountType === "supplier"
              ? "Redirecting you to complete your supplier profile..."
              : "Welcome to BuildMart! Redirecting you to the homepage..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center">
              <span className="text-[#1a2332] font-black text-2xl">B</span>
            </div>
            <div className="text-left">
              <div className="text-[#1a2332] font-black text-2xl">BuildMart</div>
              <div className="text-gray-400 text-xs tracking-widest uppercase">Uganda</div>
            </div>
          </Link>
          <h1 className="text-2xl font-black text-[#1a2332] mt-6">Create your account</h1>
          <p className="text-gray-500 text-sm mt-1">Join thousands of builders across Uganda</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {/* Account type toggle */}
          <div className="flex gap-2 mb-6 bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setAccountType("customer")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                accountType === "customer" ? "bg-yellow-400 text-[#1a2332]" : "text-gray-600"
              }`}
            >
              🛒 I&apos;m a Buyer
            </button>
            <button
              onClick={() => setAccountType("supplier")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                accountType === "supplier" ? "bg-yellow-400 text-[#1a2332]" : "text-gray-600"
              }`}
            >
              🏪 I&apos;m a Supplier
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3 mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-bold text-[#1a2332] block mb-1.5">
                {accountType === "supplier" ? "Business Name" : "Full Name"}
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={accountType === "supplier" ? "Your business name" : "John Mukasa"}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+256 700 000 000"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Min. 8 characters"
                  required
                  minLength={8}
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <input type="checkbox" required className="accent-yellow-400 w-4 h-4 mt-0.5" />
              <span className="text-xs text-gray-600">
                I agree to the{" "}
                <Link href="/terms" className="text-yellow-600 font-semibold">Terms of Use</Link>
                {" "}and{" "}
                <Link href="/privacy" className="text-yellow-600 font-semibold">Privacy Policy</Link>
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-yellow w-full py-3.5 rounded-xl font-bold text-base disabled:opacity-70"
            >
              {loading ? "Creating account..." : `Create ${accountType === "supplier" ? "Supplier" : ""} Account`}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-yellow-600 font-bold">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
