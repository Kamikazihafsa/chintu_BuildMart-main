import Link from "next/link";
import { Search, ShoppingCart, Truck, CheckCircle, ArrowRight } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Search & Browse",
    desc: "Search for the materials you need or browse by category. See prices, specifications, and supplier details upfront — no hidden costs.",
    color: "bg-yellow-400",
  },
  {
    step: "02",
    icon: ShoppingCart,
    title: "Add to Cart & Checkout",
    desc: "Add products to your cart, choose your delivery date, and complete your order in minutes. Pay securely via MTN MoMo, Airtel Money, or bank transfer.",
    color: "bg-[#1a2332]",
  },
  {
    step: "03",
    icon: Truck,
    title: "We Match Your Order",
    desc: "Our system matches your order to the best local supplier in our network based on your location and product availability.",
    color: "bg-yellow-400",
  },
  {
    step: "04",
    icon: CheckCircle,
    title: "Delivered to Your Site",
    desc: "Your materials are delivered directly to your construction site. Track your order via SMS and email updates every step of the way.",
    color: "bg-[#1a2332]",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-[#1a2332] py-16 px-4 text-center">
        <h1 className="text-4xl font-black text-white mb-4">How BuildMart Works</h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          From search to delivery — ordering construction materials has never been this simple.
        </p>
      </div>

      {/* Steps */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="space-y-12">
          {STEPS.map((step, i) => (
            <div key={step.step} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className={`w-full md:w-1/2 ${step.color} rounded-2xl p-10 flex items-center justify-center`}>
                <div className={`text-center ${step.color === "bg-yellow-400" ? "text-[#1a2332]" : "text-white"}`}>
                  <div className="text-6xl font-black opacity-20 mb-2">{step.step}</div>
                  <step.icon size={64} className="mx-auto" />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <div className="text-yellow-500 font-black text-sm mb-2">STEP {step.step}</div>
                <h2 className="text-2xl font-black text-[#1a2332] mb-4">{step.title}</h2>
                <p className="text-gray-600 leading-relaxed text-lg">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/" className="btn-yellow px-10 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2">
            Start Shopping <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
