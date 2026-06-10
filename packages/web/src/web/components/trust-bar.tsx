import { Shield, CheckCircle, Lock, EyeOff } from "lucide-react";

const trustItems = [
  { icon: Shield, label: "18+ Only" },
  { icon: CheckCircle, label: "Consent-First" },
  { icon: Lock, label: "Privacy by Design" },
  { icon: EyeOff, label: "No Explicit Content Hosted Here" },
];

export function TrustBar() {
  return (
    <section className="relative py-8 border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF0066]/5 via-transparent to-[#FF0066]/5" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {trustItems.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 text-white/40 hover:text-white/60 transition-colors duration-300"
            >
              <Icon className="w-4 h-4 text-[#FF0066]/60" />
              <span className="text-xs font-semibold tracking-[0.15em] uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
