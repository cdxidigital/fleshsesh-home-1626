import { ArrowRight, Radio, Wrench, UserPlus } from "lucide-react";
import { BrandIcon } from "./brand-logo";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#FF0066]/5 rounded-full blur-[200px] -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#FF0066]/3 rounded-full blur-[180px] translate-y-1/4 -translate-x-1/4" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF0066]/20 bg-[#FF0066]/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#FF0066] live-dot" />
            <span className="text-[#FF0066] text-xs font-semibold tracking-[0.2em] uppercase">
              Creator-First Ecosystem
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up delay-100 font-[Outfit] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight mb-8">
            Creator-first
            <br />
            adult{" "}
            <span className="gradient-text">ecosystem</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-in-up delay-200 text-lg md:text-xl text-white/50 max-w-xl leading-relaxed mb-12">
            Autonomy, safety, and scale — without compromising identity or control.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up delay-300 flex flex-wrap gap-4">
            <a
              href="#live"
              className="group flex items-center gap-3 px-7 py-4 bg-[#FF0066] hover:bg-[#FF3385] text-white font-semibold rounded-xl transition-all duration-300 btn-glow"
            >
              <Radio className="w-4 h-4" />
              Watch Live
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#products"
              className="group flex items-center gap-3 px-7 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300 border border-white/10 hover:border-[#FF0066]/30"
            >
              <Wrench className="w-4 h-4 text-[#FF0066]" />
              FanPulse Tools
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
            <a
              href="#waitlist"
              className="group flex items-center gap-3 px-7 py-4 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white font-semibold rounded-xl transition-all duration-300 border border-white/10"
            >
              <UserPlus className="w-4 h-4 text-[#FF0066]" />
              Creator Onboarding
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
          </div>
        </div>

        {/* Decorative side element - brand lips icon */}
        <div className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-72 h-72 rounded-full border border-[#FF0066]/10" />
            <div className="absolute inset-8 rounded-full border border-[#FF0066]/20" />
            <div className="absolute inset-16 rounded-full border border-[#FF0066]/30 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-[#FF0066]/5 flex items-center justify-center p-2">
                <BrandIcon size="xl" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </section>
  );
}
