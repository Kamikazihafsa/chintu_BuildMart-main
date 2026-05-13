import { Star, CheckCircle } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export default function TestimonialsSection() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="star-filled fill-current" />
                ))}
              </div>
              <span className="font-black text-[#1a2332] text-lg">Excellent</span>
            </div>
            <p className="text-gray-500 text-sm">Based on 5,000+ reviews</p>
          </div>
          <div className="sm:ml-auto text-sm text-gray-500">
            Showing our 4 &amp; 5 star reviews
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TESTIMONIALS.map((review, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-5 border border-gray-200">
              {/* Stars */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className={j < review.rating ? "star-filled fill-current" : "star-empty"}
                  />
                ))}
                {review.verified && (
                  <div className="ml-auto flex items-center gap-1 text-green-600">
                    <CheckCircle size={12} />
                    <span className="text-xs">Verified</span>
                  </div>
                )}
              </div>

              {/* Text */}
              <p className="text-sm text-gray-700 leading-relaxed mb-4 line-clamp-3">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-[#1a2332] font-black text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-[#1a2332]">{review.name}</div>
                  <div className="text-xs text-gray-500">{review.role} · {review.location}</div>
                </div>
                <div className="ml-auto text-xs text-gray-400">{review.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
