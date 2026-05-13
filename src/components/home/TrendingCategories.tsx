import Link from "next/link";
import { TRENDING_CATEGORIES } from "@/lib/data";

export default function TrendingCategories() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-black text-[#1a2332] mb-8 text-center">Trending Categories</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {TRENDING_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group block rounded-xl overflow-hidden border border-gray-200 hover:border-yellow-400 hover:shadow-lg transition-all"
            >
              <div
                className="w-full h-36 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              <div className="p-3 bg-white">
                <span className="text-sm font-bold text-[#1a2332] group-hover:text-yellow-600 transition-colors">
                  {cat.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
