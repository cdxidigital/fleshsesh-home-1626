import { useState, useEffect } from "react";
import { Menu, X, Radio } from "lucide-react";
import { BrandLogo } from "./brand-logo";

const navLinks = [
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Creators", href: "#creators" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <BrandLogo size="md" />
        </a>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 text-sm text-white/60 hover:text-white transition-colors duration-300 rounded-lg hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#live"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#FF0066] hover:bg-[#FF3385] text-white text-sm font-semibold rounded-lg transition-all duration-300 btn-glow"
          >
            <Radio className="w-3.5 h-3.5" />
            Watch Live
          </a>
          <a
            href="#products"
            className="px-5 py-2.5 border border-[#FF0066]/40 text-[#FF0066] hover:bg-[#FF0066]/10 text-sm font-semibold rounded-lg transition-all duration-300"
          >
            FanPulse
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-white/60 hover:text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/5 px-6 py-6 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <a
              href="#live"
              className="flex items-center justify-center gap-2 px-5 py-3 bg-[#FF0066] text-white text-sm font-semibold rounded-lg"
              onClick={() => setMobileOpen(false)}
            >
              <Radio className="w-3.5 h-3.5" />
              Watch Live
            </a>
            <a
              href="#products"
              className="text-center px-5 py-3 border border-[#FF0066]/40 text-[#FF0066] text-sm font-semibold rounded-lg"
              onClick={() => setMobileOpen(false)}
            >
              FanPulse
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
