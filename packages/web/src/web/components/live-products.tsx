import { ArrowRight, Video, Users, BarChart3, MapPin } from "lucide-react";

const products = [
  {
    icon: Video,
    name: "FLESHSESH Cams",
    description: "Interactive, creator-controlled live experiences with full autonomy over content and earnings.",
    cta: "Enter Cams",
    href: "#",
    live: true,
  },
  {
    icon: Users,
    name: "SINORGY Models",
    description: "Talent management, brand deals, and bookings — all handled through a single dashboard.",
    cta: "View Models",
    href: "#",
    live: true,
  },
  {
    icon: BarChart3,
    name: "FanPulse",
    description: "Creator tools, analytics, and fan engagement management to grow your audience.",
    cta: "Access Tools",
    href: "#",
    live: true,
  },
  {
    icon: MapPin,
    name: "Escort Directory",
    description: "Verified, consent-driven companion directory with robust safety features.",
    cta: "Browse Directory",
    href: "#",
    live: true,
  },
];

export function LiveProducts() {
  return (
    <section id="live" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF0066]/4 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF0066]/20 bg-[#FF0066]/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 live-dot" />
            <span className="text-[#FF0066] text-xs font-semibold tracking-[0.2em] uppercase">
              Available Now
            </span>
          </div>
          <h2 className="font-[Outfit] text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
            Live <span className="italic gradient-text">Now</span>
          </h2>
          <p className="text-white/40 text-lg mt-6 max-w-xl mx-auto">
            Our complete platform suite is active and ready to explore. Access everything you need in one ecosystem.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  icon: Icon,
  name,
  description,
  cta,
  href,
  live,
}: (typeof products)[0]) {
  return (
    <div className="group glass-card rounded-2xl p-8 transition-all duration-500 hover:scale-[1.01] gradient-border">
      <div className="flex items-start justify-between mb-6">
        <div className="w-14 h-14 rounded-2xl bg-[#FF0066]/10 flex items-center justify-center group-hover:bg-[#FF0066]/20 transition-colors duration-300">
          <Icon className="w-7 h-7 text-[#FF0066]" />
        </div>
        {live && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot" />
            <span className="text-emerald-400 text-[10px] font-bold tracking-[0.15em] uppercase">
              Live
            </span>
          </div>
        )}
      </div>

      <h3 className="font-[Outfit] text-xl font-bold text-white mb-3 group-hover:text-[#FF0066] transition-colors duration-300">
        {name}
      </h3>
      <p className="text-white/40 text-sm leading-relaxed mb-8">
        {description}
      </p>

      <a
        href={href}
        className="group/cta inline-flex items-center gap-2 px-5 py-2.5 bg-[#FF0066] hover:bg-[#FF3385] text-white text-sm font-semibold rounded-lg transition-all duration-300"
      >
        {cta}
        <ArrowRight className="w-3.5 h-3.5 group-hover/cta:translate-x-1 transition-transform" />
      </a>
    </div>
  );
}
