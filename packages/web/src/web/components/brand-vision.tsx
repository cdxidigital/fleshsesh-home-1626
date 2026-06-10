import { ArrowRight, Users, Shield, Eye, Heart } from "lucide-react";

const values = [
  { icon: Users, label: "Community-Built" },
  { icon: Shield, label: "Privacy-First" },
  { icon: Eye, label: "Transparent" },
  { icon: Heart, label: "Creator-Centric" },
];

export function BrandVision() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-[#FF0066]/3 rounded-full blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF0066]/20 bg-[#FF0066]/5 mb-8">
              <span className="text-[#FF0066] text-xs font-semibold tracking-[0.2em] uppercase">
                Brand Vision
              </span>
            </div>

            <h2 className="font-[Outfit] text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1] tracking-tight mb-6">
              Designed for{" "}
              <span className="gradient-text">Creators</span>, Built for{" "}
              <span className="gradient-text">Impact</span>
            </h2>

            <p className="text-white/50 text-lg leading-relaxed mb-8 max-w-lg">
              Every pixel, every feature, every decision is centered on creator autonomy and safety. FLESHSESH is a platform built by the community, for the community.
            </p>

            <a
              href="#ecosystem"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-[#FF0066] hover:bg-[#FF3385] text-white font-semibold rounded-xl transition-all duration-300 btn-glow"
            >
              Explore Ecosystem
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right - Values grid */}
          <div className="grid grid-cols-2 gap-4">
            {values.map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                className={`glass-card rounded-2xl p-8 transition-all duration-500 hover:scale-[1.02] ${
                  i === 1 ? "translate-y-6" : i === 3 ? "translate-y-6" : ""
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF0066]/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#FF0066]" />
                </div>
                <h3 className="font-[Outfit] text-lg font-bold text-white mb-1">
                  {label}
                </h3>
                <div className="w-8 h-0.5 bg-[#FF0066]/30 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
