"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, MapPin, Truck, CreditCard, CheckCircle, Phone } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { FEATURED_PRODUCTS, UGANDA_DISTRICTS } from "@/lib/data";

const ORDER_ITEMS = FEATURED_PRODUCTS.slice(0, 3).map((p) => ({
  ...p,
  quantity: 1,
}));

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("mtn");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    district: "",
    address: "",
    notes: "",
  });

  const subtotal = ORDER_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = 25000;
  const total = subtotal + delivery;

  const handlePlaceOrder = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(4);
    }, 2000);
  };

  const steps = ["Delivery", "Payment", "Review", "Confirm"];

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-xl sm:text-2xl font-black text-[#1a2332] mb-5">Checkout</h1>

        {/* Progress */}
        {step < 4 && (
          <div className="flex items-center gap-1 sm:gap-2 mb-6 overflow-x-auto pb-1">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-1 sm:gap-2 shrink-0">
                <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                  step > i + 1 ? "bg-green-500 text-white" :
                  step === i + 1 ? "bg-yellow-400 text-[#1a2332]" :
                  "bg-gray-200 text-gray-500"
                }`}>
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <span className={`text-xs font-semibold hidden sm:block whitespace-nowrap ${step === i + 1 ? "text-[#1a2332]" : "text-gray-400"}`}>{s}</span>
                {i < steps.length - 1 && <div className={`w-4 sm:w-8 h-0.5 ${step > i + 1 ? "bg-green-500" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2">
            {/* Step 1: Delivery */}
            {step === 1 && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="font-black text-[#1a2332] mb-5 flex items-center gap-2">
                  <MapPin size={18} className="text-yellow-500" />
                  Delivery Details
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Mukasa"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Phone *</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+256 700 000 000"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">District *</label>
                      <select
                        value={form.district}
                        onChange={(e) => setForm({ ...form, district: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                      >
                        <option value="">Select district</option>
                        {UGANDA_DISTRICTS.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Preferred Delivery Date</label>
                      <input
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Delivery Address *</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Plot number, street, area"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Delivery Notes</label>
                    <textarea
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Any special instructions for delivery..."
                      rows={2}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 resize-none"
                    />
                  </div>
                  <button onClick={() => setStep(2)} className="btn-yellow w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2">
                    Continue to Payment <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="font-black text-[#1a2332] mb-5 flex items-center gap-2">
                  <CreditCard size={18} className="text-yellow-500" />
                  Payment Method
                </h2>
                <div className="space-y-3 mb-6">
                  {[
                    { id: "mtn", label: "MTN Mobile Money", icon: "📱", desc: "Pay via MTN MoMo" },
                    { id: "airtel", label: "Airtel Money", icon: "📱", desc: "Pay via Airtel Money" },
                    { id: "bank", label: "Bank Transfer", icon: "🏦", desc: "Direct bank transfer" },
                    { id: "cash", label: "Cash on Delivery", icon: "💵", desc: "Pay when delivered" },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        paymentMethod === method.id ? "border-yellow-400 bg-yellow-50" : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        className="accent-yellow-400"
                      />
                      <span className="text-2xl">{method.icon}</span>
                      <div>
                        <div className="font-bold text-[#1a2332] text-sm">{method.label}</div>
                        <div className="text-xs text-gray-500">{method.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>

                {(paymentMethod === "mtn" || paymentMethod === "airtel") && (
                  <div className="mb-5">
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">
                      {paymentMethod === "mtn" ? "MTN" : "Airtel"} Phone Number
                    </label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        placeholder="+256 700 000 000"
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50">
                    Back
                  </button>
                  <button onClick={() => setStep(3)} className="flex-1 btn-yellow py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2">
                    Review Order <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="font-black text-[#1a2332] mb-5">Review Your Order</h2>
                <div className="space-y-3 mb-5">
                  {ORDER_ITEMS.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="w-14 h-14 rounded-lg bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${item.image})` }} />
                      <div className="flex-1">
                        <div className="text-sm font-bold text-[#1a2332]">{item.name}</div>
                        <div className="text-xs text-gray-500">Qty: {item.quantity} {item.unit}</div>
                      </div>
                      <div className="font-bold text-[#1a2332] text-sm">{formatPrice(item.price)}</div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50">
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="flex-1 btn-yellow py-3 rounded-xl font-bold text-sm disabled:opacity-70"
                  >
                    {loading ? "Placing order..." : "Place Order"}
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={40} className="text-green-500" />
                </div>
                <h2 className="text-2xl font-black text-[#1a2332] mb-2">Order Placed!</h2>
                <p className="text-gray-500 mb-2">Order #BM-{Math.floor(Math.random() * 90000) + 10000}</p>
                <p className="text-gray-500 mb-6">
                  You&apos;ll receive SMS and email updates about your delivery.
                </p>
                <div className="flex gap-3 justify-center">
                  <Link href="/" className="btn-navy px-6 py-3 rounded-xl text-sm font-bold">
                    Continue Shopping
                  </Link>
                  <Link href="/account/orders" className="btn-yellow px-6 py-3 rounded-xl text-sm font-bold">
                    Track Order
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          {step < 4 && (
            <div className="bg-white rounded-xl border border-gray-200 p-5 h-fit sticky top-24">
              <h3 className="font-black text-[#1a2332] mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {ORDER_ITEMS.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 text-sm">
                    <div className="w-10 h-10 rounded-lg bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${item.image})` }} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-[#1a2332] truncate text-xs">{item.name}</div>
                      <div className="text-gray-400 text-xs">x{item.quantity}</div>
                    </div>
                    <div className="font-bold text-xs shrink-0">{formatPrice(item.price)}</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span>{formatPrice(delivery)}</span>
                </div>
                <div className="flex justify-between font-black text-[#1a2332] text-base pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
