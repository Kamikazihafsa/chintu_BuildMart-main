import Link from "next/link";

const TOP_CATEGORIES = [
  { name: "Portland Cement", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=120&q=80", slug: "cement-concrete" },
  { name: "Reinforcement Bars", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&q=80", slug: "steel-iron" },
  { name: "River Sand", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=120&q=80", slug: "sand-aggregates" },
  { name: "Plywood Sheets", image: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=120&q=80", slug: "timber-wood" },
  { name: "Iron Sheets", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=120&q=80", slug: "roofing" },
];

export default function TopCategoriesBar() {
  return (
    <section className="bg-[#1a2332] py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <h3 className="text-white font-black text-lg shrink-0 text-center md:text-left">Top product categories</h3>
          <div className="flex items-center gap-6 overflow-x-auto pb-2 md:pb-0 w-full">
            {TOP_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="flex flex-col items-center gap-2 shrink-0 group"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-transparent group-hover:border-yellow-400 transition-colors">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${cat.image})` }}
                  />
                </div>
                <span className="text-xs text-gray-300 group-hover:text-yellow-400 transition-colors text-center whitespace-nowrap">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
