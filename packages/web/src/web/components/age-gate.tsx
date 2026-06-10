import { useState, useEffect } from "react";
import { Shield, CheckCircle } from "lucide-react";
import { BrandLogo } from "./brand-logo";

export function AgeGate({ onVerified }: { onVerified: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const verified = localStorage.getItem("age-verified");
    if (verified === "true") {
      setVisible(false);
      onVerified();
    }
  }, [onVerified]);

  const handleEnter = () => {
    localStorage.setItem("age-verified", "true");
    setVisible(false);
    onVerified();
  };

  const handleExit = () => {
    window.location.href = "https://google.com";
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0a]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FF0066]/5 blur-[150px]" />

      <div className="relative w-full max-w-lg mx-4 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <BrandLogo size="xl" />
        </div>

        {/* Shield icon */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="absolute w-24 h-24 rounded-full bg-[#FF0066]/20 blur-xl glow-pulse" />
          <div className="relative w-16 h-16 rounded-full border border-[#FF0066]/30 flex items-center justify-center">
            <Shield className="w-8 h-8 text-[#FF0066]" />
          </div>
        </div>

        <h2 className="font-[Outfit] text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Age Verification Required
        </h2>
        <p className="text-white/50 text-lg mb-10 max-w-md mx-auto leading-relaxed">
          This website contains adult content and is intended for adults only.
        </p>

        {/* Conditions */}
        <div className="glass-card rounded-2xl p-6 mb-10 text-left max-w-md mx-auto">
          <p className="text-white/70 text-sm mb-4 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#FF0066] shrink-0" />
            By entering this website, you confirm that:
          </p>
          <ul className="space-y-3 text-sm">
            {[
              ["You are ", "at least 18 years of age"],
              ["Adult content is ", "legal in your jurisdiction"],
              ["You are accessing this site ", "voluntarily"],
              ["You agree to our ", "Terms of Service"],
            ].map(([text, highlight], i) => (
              <li key={i} className="flex items-start gap-3 text-white/60">
                <span className="w-1 h-1 rounded-full bg-[#FF0066] mt-2 shrink-0" />
                <span>
                  {text}
                  <span className="text-[#FF0066] font-medium">{highlight}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <button
            onClick={handleEnter}
            className="flex-1 py-4 px-8 bg-[#FF0066] hover:bg-[#FF3385] text-white font-semibold rounded-xl transition-all duration-300 btn-glow flex items-center justify-center gap-2 text-sm tracking-wide uppercase"
          >
            <Shield className="w-4 h-4" />
            I am 18 or Older — Enter
          </button>
          <button
            onClick={handleExit}
            className="flex-1 py-4 px-8 bg-white/5 hover:bg-white/10 text-white/60 font-medium rounded-xl transition-all duration-300 border border-white/10 text-sm tracking-wide uppercase"
          >
            I am Under 18 — Exit
          </button>
        </div>

        <p className="text-white/20 text-xs mt-8 max-w-sm mx-auto leading-relaxed">
          This age verification is required by law. No explicit content is hosted on this domain. We use cookies to remember your verification.
        </p>
      </div>
    </div>
  );
}
