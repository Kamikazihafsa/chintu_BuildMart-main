"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { FEATURED_PRODUCTS } from "@/lib/data";

type CartItem = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  supplier: string;
  quantity: number;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(
    FEATURED_PRODUCTS.slice(0, 3).map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      unit: p.unit,
      image: p.image,
      supplier: p.supplier,
      quantity: 1,
    }))
  );
  const [promoCode, setPromoCode] = useState("");

  const updateQty = (id: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = 25000;
  const total = subtotal + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-[#1a2332] mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add some products to get started</p>
          <Link href="/" className="btn-yellow px-8 py-3 rounded-xl inline-block font-bold">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-xl sm:text-2xl font-black text-[#1a2332] mb-5">
          Your Cart ({cartItems.length} items)
        </h1>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4">
                <div
                  className="w-24 h-24 rounded-lg bg-cover bg-center shrink-0"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/product/${item.id}`} className="font-bold text-[#1a2332] hover:text-yellow-600 transition-colors">
                        {item.name}
                      </Link>
                      <div className="text-xs text-gray-500 mt-0.5">Supplied by: {item.supplier}</div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-100"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-[#1a2332]">{formatPrice(item.price * item.quantity)}</div>
                      <div className="text-xs text-gray-500">{formatPrice(item.price)} / {item.unit}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link href="/" className="flex items-center gap-2 text-yellow-600 font-bold text-sm hover:text-yellow-700">
              ← Continue Shopping
            </Link>
          </div>

          {/* Order summary */}
          <div className="space-y-4">
            {/* Promo code */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-bold text-[#1a2332] mb-3 flex items-center gap-2">
                <Tag size={16} />
                Promo Code
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400"
                />
                <button className="btn-yellow px-4 py-2 rounded-lg text-sm font-bold">Apply</button>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-black text-[#1a2332] mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-semibold">{formatPrice(delivery)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between">
                  <span className="font-black text-[#1a2332]">Total</span>
                  <span className="font-black text-[#1a2332] text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="btn-yellow w-full py-3.5 rounded-xl flex items-center justify-center gap-2 font-bold mt-5 text-base"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </Link>

              <div className="mt-4 text-center text-xs text-gray-500">
                🔒 Secure checkout · MTN & Airtel Money accepted
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
