"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, ChevronRight, Minus, Plus, MapPin, CheckCircle } from "lucide-react";
import { FEATURED_PRODUCTS } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/products/ProductCard";

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = FEATURED_PRODUCTS.find((p) => p.id === params.id) || FEATURED_PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [wishlist, setWishlist] = useState(false);

  const images = [product.image, product.image, product.image];

  const relatedProducts = FEATURED_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 overflow-x-auto">
          <nav className="flex items-center gap-2 text-sm text-gray-500 whitespace-nowrap">
            <Link href="/" className="hover:text-yellow-600">Home</Link>
            <ChevronRight size={14} />
            <Link href={`/category/${product.category.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-yellow-600">
              {product.category}
            </Link>
            <ChevronRight size={14} />
            <span className="text-gray-800 font-medium truncate max-w-[160px] sm:max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10">
          {/* Images */}
          <div>
            <div className="bg-white rounded-xl overflow-hidden border border-gray-200 mb-3">
              <div
                className="w-full h-96 bg-cover bg-center"
                style={{ backgroundImage: `url(${images[activeImage]})` }}
              />
            </div>
            <div className="flex gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    activeImage === i ? "border-yellow-400" : "border-gray-200"
                  }`}
                >
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${img})` }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div>
            {product.badge && (
              <span className={product.badge === "core" ? "badge-core" : "badge-popular"}>
                {product.badge === "bestseller" ? "Most Popular" : product.badge.toUpperCase()}
              </span>
            )}

            <h1 className="text-2xl font-black text-[#1a2332] mt-3 mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(product.rating) ? "star-filled fill-current" : "star-empty"}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">{product.rating} ({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="bg-gray-50 rounded-xl p-5 mb-5">
              <div className="text-3xl font-black text-[#1a2332]">{formatPrice(product.price)}</div>
              <div className="text-gray-500 text-sm">per {product.unit} · inc. VAT</div>
              <div className="text-green-600 text-sm font-semibold mt-1 flex items-center gap-1">
                <CheckCircle size={14} />
                In Stock — Ready to ship
              </div>
            </div>

            {/* Supplier */}
            <div className="flex items-center gap-3 mb-5 p-4 bg-white rounded-xl border border-gray-200">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-black text-[#1a2332]">
                {product.supplier.charAt(0)}
              </div>
              <div>
                <div className="text-sm font-bold text-[#1a2332]">{product.supplier}</div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <MapPin size={11} />
                  <span>Kampala, Uganda</span>
                  <span className="ml-2 text-green-600 font-semibold">✓ Verified</span>
                </div>
              </div>
              <Link href="#" className="ml-auto text-xs text-yellow-600 font-bold hover:underline">
                View Shop →
              </Link>
            </div>

            {/* Quantity */}
            <div className="mb-5">
              <label className="text-sm font-bold text-[#1a2332] mb-2 block">Quantity</label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="qty-input w-14 text-center font-bold text-[#1a2332] border-x-2 border-gray-200 h-10 focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span className="text-sm text-gray-500">
                  Total: <strong className="text-[#1a2332]">{formatPrice(product.price * quantity)}</strong>
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <button className="btn-yellow flex-1 py-3.5 rounded-xl flex items-center justify-center gap-2 text-base font-bold">
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button
                onClick={() => setWishlist(!wishlist)}
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-colors ${
                  wishlist ? "border-red-400 bg-red-50 text-red-500" : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <Heart size={20} className={wishlist ? "fill-current" : ""} />
              </button>
              <button className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center hover:border-gray-300 transition-colors">
                <Share2 size={20} />
              </button>
            </div>

            {/* Delivery info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <Truck size={18} className="text-green-600 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-green-800">Fast Delivery Available</div>
                  <div className="text-xs text-green-600">Order before 2pm for next-day delivery in Kampala</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <Shield size={18} className="text-blue-600 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-blue-800">Quality Guaranteed</div>
                  <div className="text-xs text-blue-600">All products verified by BuildMart quality team</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-10 bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-black text-[#1a2332] mb-4">Product Description</h2>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold text-[#1a2332] mb-3">Specifications</h3>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["Category", product.category],
                    ["Unit", product.unit],
                    ["Supplier", product.supplier],
                    ["SKU", `BM-${product.id.toUpperCase()}`],
                    ["Availability", "In Stock"],
                  ].map(([key, val]) => (
                    <tr key={key} className="border-b border-gray-100">
                      <td className="py-2 text-gray-500 font-medium w-1/2">{key}</td>
                      <td className="py-2 text-[#1a2332] font-semibold">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Related products */}
        <div className="mt-10">
          <h2 className="text-xl font-black text-[#1a2332] mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
