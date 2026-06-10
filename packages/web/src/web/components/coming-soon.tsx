import { Smartphone, ArrowRight, Sparkles } from "lucide-react";

export function ComingSoon() {
  return (
    <section id="products" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#FF0066]/4 rounded-full blur-[200px] translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FF0066]/20 bg-[#FF0066]/5 mb-8">
            <Sparkles className="w-3.5 h-3.5 text-[#FF0066]" />
            <span className="text-[#FF0066] text-xs font-semibold tracking-[0.2em] uppercase">
              Coming Soon
            </span>
          </div>
          <h2 className="font-[Outfit] text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
            Next-Gen <span className="italic gradient-text">Tools</span>
          </h2>
          <p className="text-white/40 text-lg mt-6 max-w-xl mx-auto">
            Revolutionary platforms designed to give creators ultimate control, privacy, and earning potential.
          </p>
        </div>

        {/* App card */}
        <div className="max-w-3xl mx-auto">
          <div className="group glass-card rounded-3xl p-10 md:p-14 gradient-border transition-all duration-500 hover:scale-[1.01]">
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF0066] to-[#FF3385] flex items-center justify-center shrink-0 shadow-lg shadow-[#FF0066]/20">
                <Smartphone className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#FF0066]/10 border border-[#FF0066]/20 text-[#FF0066] text-[10px] font-bold tracking-[0.15em] uppercase">
                    Coming Soon
                  </span>
                </div>
                <h3 className="font-[Outfit] text-3xl md:text-4xl font-bold text-white mb-4">
                  FLESHSESH App
                </h3>
                <p className="text-white/40 text-lg leading-relaxed mb-8">
                  Pocket command centre for earnings, schedule, and safety. Everything you need to manage your creator business, right from your phone.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#waitlist"
                    className="group/cta inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300 border border-white/10 hover:border-[#FF0066]/30"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#waitlist"
                    className="inline-flex items-center gap-2 text-[#FF0066] hover:text-[#FF3385] font-semibold transition-colors duration-300"
                  >
                    Join Waitlist
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
