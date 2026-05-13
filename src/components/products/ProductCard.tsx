import Link from "next/link";
import { Star, ShoppingCart, MapPin } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export type ProductCardProps = {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  supplier: string;
  inStock: boolean;
  description?: string;
};

export default function ProductCard({
  id,
  name,
  price,
  unit,
  category,
  image,
  rating,
  reviews,
  badge,
  supplier,
  inStock,
}: ProductCardProps) {
  return (
    <div className="product-card bg-white rounded-lg border border-gray-200 overflow-hidden group relative">
      {/* Badge */}
      {badge && (
        <div className="absolute top-2 left-2 z-10">
          <span className={badge === "core" ? "badge-core" : "badge-popular"}>
            {badge === "bestseller" ? "Most Popular" : badge === "core" ? "CORE" : "Popular"}
          </span>
        </div>
      )}

      {/* Image */}
      <Link href={`/product/${id}`} className="block relative overflow-hidden bg-gray-100">
        <div
          className="w-full h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
          style={{ backgroundImage: `url(${image})` }}
        />
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <Link
          href={`/category/${category.toLowerCase().replace(/\s+/g, "-")}`}
          className="text-xs text-gray-500 hover:text-yellow-600 font-medium"
        >
          {category}
        </Link>

        {/* Name */}
        <Link href={`/product/${id}`}>
          <h3 className="font-bold text-[#1a2332] mt-1 mb-2 line-clamp-2 hover:text-yellow-600 transition-colors">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(rating) ? "star-filled fill-current" : "star-empty"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({reviews})</span>
        </div>

        {/* Supplier */}
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <MapPin size={11} />
          <span>{supplier}</span>
        </div>

        {/* Price & Add to cart */}
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
          <div>
            <div className="text-xl font-black text-[#1a2332]">{formatPrice(price)}</div>
            <div className="text-xs text-gray-500">per {unit}</div>
          </div>
          <button
            className="btn-yellow px-4 py-2 rounded-md flex items-center gap-1.5 text-sm"
            disabled={!inStock}
          >
            <ShoppingCart size={14} />
            <span>Add</span>
          </button>
        </div>

        {!inStock && (
          <div className="mt-2 text-xs text-red-600 font-semibold">Out of stock</div>
        )}
      </div>
    </div>
  );
}
