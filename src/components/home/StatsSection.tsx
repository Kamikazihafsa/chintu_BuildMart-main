import { STATS } from "@/lib/data";

export default function StatsSection() {
  return (
    <section className="bg-yellow-400 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-black text-[#1a2332]">{stat.value}</div>
              <div className="text-[#1a2332]/70 text-sm font-semibold mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
