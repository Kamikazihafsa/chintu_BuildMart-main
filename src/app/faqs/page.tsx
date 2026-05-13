"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQS = [
  {
    category: "About BuildMart",
    items: [
      {
        q: "What is BuildMart Uganda?",
        a: "BuildMart is Uganda's leading online marketplace for construction materials. We connect buyers (contractors, builders, homeowners) with verified local suppliers across Uganda, offering transparent pricing and reliable delivery.",
      },
      {
        q: "How many suppliers are on BuildMart?",
        a: "We have over 500 active verified supplier branches across Uganda, covering all major districts including Kampala, Wakiso, Jinja, Mbarara, Gulu, and more.",
      },
      {
        q: "What types of products do you sell?",
        a: "We specialise in construction materials including cement, steel/rebar, timber, roofing, sand & aggregates, bricks & blocks, plumbing, electrical, tiles, paint, doors & windows, and more.",
      },
    ],
  },
  {
    category: "Ordering & Delivery",
    items: [
      {
        q: "How do I place an order?",
        a: "Simply search for the product you need, add it to your cart, choose your delivery date, and complete checkout. You can pay via MTN MoMo, Airtel Money, bank transfer, or cash on delivery.",
      },
      {
        q: "How long does delivery take?",
        a: "Standard delivery is typically within 1-3 working days depending on your location. In Kampala and Wakiso, same-day or next-day delivery is often available.",
      },
      {
        q: "Do you deliver across Uganda?",
        a: "Yes, we deliver to all major districts across Uganda. Delivery times and charges may vary for remote areas.",
      },
      {
        q: "How do I track my order?",
        a: "Once your order is placed, you'll receive SMS and email updates at every stage. You can also track your order in real-time from your account dashboard.",
      },
    ],
  },
  {
    category: "For Suppliers",
    items: [
      {
        q: "How do I become a supplier on BuildMart?",
        a: "Register your business on our Supplier Registration page. We'll review your application within 24 hours. Once approved, you can start listing your products immediately.",
      },
      {
        q: "Is there a fee to list products?",
        a: "Basic listing is free. We charge a small commission on completed sales. Contact us for details on our supplier pricing plans.",
      },
      {
        q: "How do I receive payments?",
        a: "Payments are processed through BuildMart and transferred to your registered MTN MoMo, Airtel Money, or bank account within 2-3 business days of order delivery.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    items: [
      {
        q: "Can I return products?",
        a: "Yes, returns are accepted within 7 days of delivery for most products. Some items like cement, plaster, and perishable materials cannot be returned. Contact our support team to initiate a return.",
      },
      {
        q: "What if my order arrives damaged?",
        a: "Take photos of the damage and contact our support team immediately. We'll arrange a replacement or refund depending on the situation.",
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4"
      >
        <span className="font-semibold text-[#1a2332] text-sm">{q}</span>
        {open ? <ChevronUp size={16} className="text-yellow-500 shrink-0" /> : <ChevronDown size={16} className="text-gray-400 shrink-0" />}
      </button>
      {open && (
        <div className="pb-4 text-sm text-gray-600 leading-relaxed">{a}</div>
      )}
    </div>
  );
}

export default function FAQsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-[#1a2332] py-12 px-4 text-center">
        <h1 className="text-3xl font-black text-white mb-3">Frequently Asked Questions</h1>
        <p className="text-gray-400">Everything you need to know about BuildMart Uganda</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="space-y-6">
          {FAQS.map((section) => (
            <div key={section.category} className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-black text-[#1a2332] mb-4 text-lg">{section.category}</h2>
              <div>
                {section.items.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-yellow-400 rounded-xl p-8 text-center">
          <h3 className="font-black text-[#1a2332] text-xl mb-2">Still have questions?</h3>
          <p className="text-[#1a2332]/70 mb-4">Our support team is here to help</p>
          <a href="tel:+256700000000" className="btn-navy px-8 py-3 rounded-xl font-bold inline-block">
            Call +256 700 000 000
          </a>
        </div>
      </div>
    </div>
  );
}
