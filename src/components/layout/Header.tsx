"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingCart, User, Search, Menu, X, ChevronDown,
  Phone, MapPin, LogIn, UserPlus,
} from "lucide-react";
import { CATEGORIES } from "@/lib/data";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount] = useState(3);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCategoryEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveCategory(id);
  };
  const handleCategoryLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveCategory(null), 200);
  };
  const handleMegaEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  const activeCat = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg">

      {/* ── TOP BAR (desktop only) ── */}
      <div className="hidden md:block bg-[#111c2b] text-xs text-gray-400 py-1.5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Phone size={11} className="text-yellow-400" />
              +256 700 000 000
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={11} className="text-yellow-400" />
              Delivering across Uganda
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/supplier/register" className="hover:text-yellow-400 transition-colors">
              Become a Supplier
            </Link>
            <span className="text-gray-600">|</span>
            <Link href="/how-it-works" className="hover:text-yellow-400 transition-colors">
              How It Works
            </Link>
          </div>
        </div>
      </div>

      {/* ── MAIN HEADER ── */}
      <div className="bg-[#1a2332]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center gap-3 md:gap-4">

          {/* Logo — fixed width so search stays centred */}
          <Link href="/" className="flex items-center gap-2 shrink-0 w-36 md:w-44">
            <div className="w-9 h-9 bg-yellow-400 rounded-lg flex items-center justify-center shrink-0">
              <span className="text-[#1a2332] font-black text-lg leading-none">B</span>
            </div>
            <div className="leading-tight">
              <div className="text-yellow-400 font-black text-lg tracking-tight">BuildMart</div>
              <div className="text-gray-500 text-[9px] tracking-widest uppercase hidden md:block">Uganda</div>
            </div>
          </Link>

          {/* Search — takes all remaining space between logo and actions */}
          <div className="flex-1 hidden md:flex">
            <input
              type="text"
              placeholder="Search for cement, steel, timber, tiles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 text-sm bg-white text-gray-800 rounded-l-lg border-0 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <button className="btn-yellow px-5 py-2.5 rounded-r-lg flex items-center gap-2 text-sm font-bold shrink-0">
              <Search size={15} />
              Search
            </button>
          </div>

          {/* ── RIGHT ACTIONS — pushed to far end with ml-auto on mobile ── */}
          <div className="ml-auto md:ml-0 flex items-center gap-1 md:gap-2 shrink-0">

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center gap-1.5 text-white hover:text-yellow-400 transition-colors px-2 py-1.5 rounded-lg hover:bg-white/10"
            >
              <div className="relative">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-400 text-[#1a2332] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center leading-none">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-[9px] text-gray-400 leading-none">Cart</div>
                <div className="text-xs font-bold leading-none mt-0.5">UGX 0</div>
              </div>
            </Link>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 bg-white/20" />

            {/* Sign In */}
            <Link
              href="/auth/login"
              className="hidden md:flex items-center gap-1.5 text-white hover:text-yellow-400 transition-colors px-2 py-1.5 rounded-lg hover:bg-white/10"
            >
              <User size={18} />
              <div className="text-left">
                <div className="text-[9px] text-gray-400 leading-none">Account</div>
                <div className="text-xs font-bold leading-none mt-0.5">Sign In</div>
              </div>
            </Link>

            {/* Sign Up */}
            <Link
              href="/auth/register"
              className="hidden md:inline-flex items-center gap-1.5 btn-yellow px-3 py-2 rounded-lg text-xs font-bold"
            >
              <UserPlus size={14} />
              Sign Up
            </Link>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile search bar — sits below the logo row */}
        <div className="md:hidden px-4 pb-3">
          <div className="flex">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-3 py-2.5 text-sm bg-white text-gray-800 rounded-l-lg focus:outline-none"
            />
            <button className="btn-yellow px-4 py-2.5 rounded-r-lg">
              <Search size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* ── CATEGORY NAV (desktop) ── */}
      <div className="hidden md:block bg-[#243044] border-b border-[#2d3f55] relative">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center">
            {CATEGORIES.slice(0, 10).map((cat) => (
              <div
                key={cat.id}
                className="relative"
                onMouseEnter={() => handleCategoryEnter(cat.id)}
                onMouseLeave={handleCategoryLeave}
              >
                <Link
                  href={`/category/${cat.slug}`}
                  className={`flex items-center gap-1 px-3 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                    activeCategory === cat.id
                      ? "text-yellow-400 bg-[#1a2332]"
                      : "text-gray-200 hover:text-yellow-400 hover:bg-[#1a2332]"
                  }`}
                >
                  {cat.name}
                  <ChevronDown size={11} className="opacity-50" />
                </Link>
              </div>
            ))}
            <Link
              href="/categories"
              className="ml-auto px-3 py-3 text-sm font-bold text-yellow-400 hover:text-yellow-300 whitespace-nowrap"
            >
              All Categories →
            </Link>
          </nav>
        </div>

        {/* Mega menu */}
        {activeCategory && activeCat && (
          <div
            className="mega-menu absolute top-full left-0 right-0 bg-white shadow-2xl border-t-2 border-yellow-400 z-50"
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleCategoryLeave}
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex gap-8">
              <div className="flex-1">
                <h3 className="font-black text-[#1a2332] text-base mb-4 flex items-center gap-2">
                  <span>{activeCat.icon}</span>
                  {activeCat.name}
                </h3>
                <div className="grid grid-cols-3 gap-1">
                  {activeCat.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      href={`/category/${activeCat.slug}?sub=${encodeURIComponent(sub)}`}
                      className="text-sm text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 px-3 py-2 rounded-md transition-colors"
                    >
                      {sub}
                    </Link>
                  ))}
                  <Link
                    href={`/category/${activeCat.slug}`}
                    className="text-sm font-bold text-yellow-600 px-3 py-2"
                  >
                    View all →
                  </Link>
                </div>
              </div>
              <div className="w-44 shrink-0">
                <div
                  className="w-full h-32 rounded-lg bg-cover bg-center"
                  style={{ backgroundImage: `url(${activeCat.image})` }}
                />
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">{activeCat.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── TRUST BAR (desktop) ── */}
      <div className="hidden md:block bg-yellow-400 py-1.5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-[#1a2332] text-xs font-semibold">
          <span>⭐ Rated Excellent by 5,000+ customers</span>
          <span>🚚 Fast delivery across Uganda</span>
          <span>💰 Fair, transparent pricing</span>
          <span>🔒 MTN &amp; Airtel Money accepted</span>
        </div>
      </div>

      {/* ── MOBILE MENU DRAWER ── */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1a2332] border-t border-[#2d3f55] overflow-y-auto max-h-[calc(100vh-120px)]">
          {/* Auth buttons */}
          <div className="px-4 pt-4 pb-3 flex gap-2 border-b border-[#2d3f55]">
            <Link
              href="/auth/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-gray-500 text-white text-sm font-semibold rounded-xl hover:border-yellow-400 hover:text-yellow-400 transition-colors"
            >
              <LogIn size={15} /> Sign In
            </Link>
            <Link
              href="/auth/register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 btn-yellow text-sm font-bold rounded-xl"
            >
              <UserPlus size={15} /> Sign Up
            </Link>
          </div>

          {/* Cart link */}
          <div className="px-4 py-3 border-b border-[#2d3f55]">
            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 text-white hover:text-yellow-400 transition-colors"
            >
              <div className="relative">
                <ShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-yellow-400 text-[#1a2332] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-sm font-semibold">My Cart ({cartCount} items)</span>
            </Link>
          </div>

          {/* Categories */}
          <div className="px-4 py-2">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-2 mt-1">
              Browse Categories
            </p>
            <div className="space-y-0.5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 text-gray-200 hover:text-yellow-400 hover:bg-[#243044] rounded-lg transition-colors"
                >
                  <span className="text-lg w-6 text-center">{cat.icon}</span>
                  <span className="text-sm font-medium">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom links */}
          <div className="px-4 py-4 border-t border-[#2d3f55] flex flex-wrap gap-3">
            {[
              { label: "How It Works", href: "/how-it-works" },
              { label: "About Us", href: "/about" },
              { label: "FAQs", href: "/faqs" },
              { label: "Contact", href: "/contact" },
              { label: "Become a Supplier", href: "/supplier/register" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs text-gray-400 hover:text-yellow-400 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
