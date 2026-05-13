import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a2332] text-white">
      {/* Payment methods */}
      <div className="border-b border-[#2d3f55] py-5">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-400 text-xs mb-3">Secure Payment Methods</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {["MTN Mobile Money", "Airtel Money", "Visa", "Mastercard", "Bank Transfer"].map((method) => (
              <div key={method} className="bg-white text-[#1a2332] px-3 py-1.5 rounded-md text-xs font-bold">
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">

          {/* Brand — full width on mobile */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-yellow-400 rounded-lg flex items-center justify-center shrink-0">
                <span className="text-[#1a2332] font-black text-lg">B</span>
              </div>
              <div>
                <div className="text-yellow-400 font-black text-xl">BuildMart</div>
                <div className="text-gray-500 text-[9px] tracking-widest uppercase">Uganda</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4 max-w-sm">
              Uganda&apos;s leading online marketplace for construction materials.
              Fair prices and reliable delivery from verified local suppliers.
            </p>
            <div className="space-y-1.5 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-yellow-400 shrink-0" />
                <span>+256 700 000 000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={13} className="text-yellow-400 shrink-0" />
                <span>hello@buildmart.ug</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-yellow-400 shrink-0" />
                <span>Plot 45, Kampala Road, Kampala</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              {["FB", "TW", "IG", "YT"].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="w-8 h-8 bg-[#243044] rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-[#1a2332] transition-colors text-xs font-bold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Our Company */}
          <div>
            <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Company</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", href: "/about" },
                { label: "How It Works", href: "/how-it-works" },
                { label: "Why Choose Us", href: "/why-choose-us" },
                { label: "FAQs", href: "/faqs" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-yellow-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Suppliers */}
          <div>
            <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Suppliers</h4>
            <ul className="space-y-2">
              {[
                { label: "Become a Supplier", href: "/supplier/register" },
                { label: "Supplier Dashboard", href: "/supplier/dashboard" },
                { label: "List Products", href: "/supplier/products/new" },
                { label: "Supplier FAQs", href: "/faqs#suppliers" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-yellow-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Policies</h4>
            <ul className="space-y-2">
              {[
                { label: "Privacy Policy", href: "/privacy" },
                { label: "Terms of Use", href: "/terms" },
                { label: "Delivery Policy", href: "/delivery" },
                { label: "Returns & Refunds", href: "/returns" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-yellow-400 text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#2d3f55] py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-1 text-xs text-gray-500 text-center sm:text-left">
          <span>© 2026 BuildMart Uganda. All rights reserved.</span>
          <span>Registered in Uganda | BuildMart Technologies Ltd</span>
        </div>
      </div>
    </footer>
  );
}
