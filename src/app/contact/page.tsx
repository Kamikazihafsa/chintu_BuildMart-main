"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-[#1a2332] py-12 px-4 text-center">
        <h1 className="text-3xl font-black text-white mb-3">Contact Us</h1>
        <p className="text-gray-400">We&apos;re here to help. Reach out anytime.</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-5">
            {[
              { icon: Phone, title: "Phone", value: "+256 700 000 000", sub: "Mon-Sat, 8am-6pm" },
              { icon: Mail, title: "Email", value: "hello@buildmart.ug", sub: "We reply within 2 hours" },
              { icon: MapPin, title: "Office", value: "Plot 45, Kampala Road", sub: "Kampala, Uganda" },
              { icon: Clock, title: "Hours", value: "Mon-Sat: 8am - 6pm", sub: "Sun: 10am - 4pm" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-5">
                <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-[#1a2332]" />
                </div>
                <div>
                  <div className="font-bold text-[#1a2332] text-sm">{item.title}</div>
                  <div className="text-gray-700 text-sm">{item.value}</div>
                  <div className="text-gray-400 text-xs">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2 bg-white rounded-xl border border-gray-200 p-8">
            {sent ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-black text-[#1a2332] mb-2">Message Sent!</h3>
                <p className="text-gray-500">We&apos;ll get back to you within 2 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="font-black text-[#1a2332] text-xl mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Name *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Phone</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Subject *</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400"
                    >
                      <option value="">Select subject</option>
                      <option>Order enquiry</option>
                      <option>Supplier registration</option>
                      <option>Product enquiry</option>
                      <option>Delivery issue</option>
                      <option>Returns & refunds</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-[#1a2332] block mb-1.5">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-yellow w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2">
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
