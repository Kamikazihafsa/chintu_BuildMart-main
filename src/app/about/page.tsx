import Link from "next/link";
import { STATS } from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-[#1a2332] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-4">About BuildMart Uganda</h1>
          <p className="text-gray-400 text-lg">
            We&apos;re on a mission to make buying construction materials in Uganda simple, fair, and reliable.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Story */}
        <div className="mb-16">
          <h2 className="text-2xl font-black text-[#1a2332] mb-6">Our Story</h2>
          <div className="prose prose-lg text-gray-600 space-y-4">
            <p>
              BuildMart was born out of a real frustration. Anyone who has tried to build in Uganda knows the pain — 
              calling supplier after supplier, getting different prices, waiting for deliveries that never come on time, 
              and never knowing if you&apos;re getting a fair deal.
            </p>
            <p>
              We set out to fix that. By bringing together Uganda&apos;s fragmented construction materials supply chain 
              onto one digital platform, we give buyers access to hundreds of verified suppliers, transparent pricing, 
              and reliable delivery — all through a single account.
            </p>
            <p>
              Whether you&apos;re a small contractor building a family home in Wakiso, or a large developer managing 
              multiple sites across the country, BuildMart gives you the tools to source materials efficiently and 
              keep your projects moving.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-[#1a2332] rounded-2xl p-10 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-black text-yellow-400">{stat.value}</div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-2xl font-black text-[#1a2332] mb-8">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "🤝", title: "Transparency", desc: "Fair, market-informed prices with no hidden costs or haggling." },
              { icon: "⚡", title: "Reliability", desc: "Delivery dates you can actually plan around, with real-time tracking." },
              { icon: "🌍", title: "Local First", desc: "Supporting Uganda's local suppliers and building the construction ecosystem." },
            ].map((v) => (
              <div key={v.title} className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-black text-[#1a2332] mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link href="/supplier/register" className="btn-yellow px-8 py-3 rounded-xl font-bold inline-block mr-4">
            Become a Supplier
          </Link>
          <Link href="/contact" className="btn-navy px-8 py-3 rounded-xl font-bold inline-block">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
