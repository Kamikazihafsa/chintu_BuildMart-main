import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PromoSection() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Promo 1 - Supplier CTA */}
          <div className="relative bg-[#1a2332] rounded-xl overflow-hidden p-6 sm:p-8">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20"
              style={{
                backgroundImage: "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&q=60)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="relative z-10">
              <div className="inline-block bg-yellow-400 text-[#1a2332] text-xs font-black px-3 py-1 rounded-full mb-3">
                FOR SUPPLIERS
              </div>
              <h3 className="text-white font-black text-lg sm:text-xl uppercase mb-2">
                SELL YOUR MATERIALS ON BUILDMART
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Reach thousands of builders across Uganda. Set up your shop in minutes.
              </p>
              <Link
                href="/supplier/register"
                className="inline-flex items-center gap-2 bg-yellow-400 text-[#1a2332] font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-yellow-300 transition-colors"
              >
                START SELLING <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Promo 2 - Beat any quote */}
          <div className="relative bg-yellow-400 rounded-xl overflow-hidden p-6 sm:p-8">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20"
              style={{
                backgroundImage: "url(https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=300&q=60)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="relative z-10">
              <h3 className="text-[#1a2332] font-black text-lg sm:text-xl uppercase mb-2">
                BEAT ANY QUOTE BY AT LEAST 5%
              </h3>
              <p className="text-[#1a2332]/70 text-sm mb-4">
                Found a cheaper price elsewhere? Send us your quote and we&apos;ll beat it.
              </p>
              <Link
                href="/beat-my-quote"
                className="inline-flex items-center gap-2 bg-[#1a2332] text-white font-bold px-5 py-2.5 rounded-lg text-sm hover:bg-[#243044] transition-colors"
              >
                SEND US YOUR QUOTE <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
