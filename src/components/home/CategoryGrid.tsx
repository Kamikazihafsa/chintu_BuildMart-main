import Link from "next/link";
import { CATEGORIES } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-[#1a2332]">Shop by Category</h2>
          <p className="text-gray-500 text-sm mt-1">Browse all construction material categories</p>
          <Link
            href="/categories"
            className="inline-block mt-2 text-yellow-600 font-bold text-sm hover:text-yellow-700"
          >
            View All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="category-card group flex flex-col items-center text-center p-3 sm:p-4 rounded-xl border border-gray-200 hover:border-yellow-400 hover:shadow-md bg-white"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-yellow-50 flex items-center justify-center text-xl sm:text-2xl mb-2 sm:mb-3 group-hover:bg-yellow-400 transition-colors">
                {cat.icon}
              </div>
              <span className="text-[10px] sm:text-xs font-semibold text-[#1a2332] leading-tight">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
