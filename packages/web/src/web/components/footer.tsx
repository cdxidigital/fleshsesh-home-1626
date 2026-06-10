import { BrandLogo } from "./brand-logo";

const footerLinks = {
  Ecosystem: [
    { label: "Watch Live", href: "#live" },
    { label: "Models", href: "#" },
    { label: "Ecosystem Hub", href: "#ecosystem" },
  ],
  Products: [
    { label: "FanPulse", href: "#products" },
    { label: "App", href: "#products" },
    { label: "Escort Directory", href: "#" },
  ],
  Creators: [
    { label: "Onboarding", href: "#waitlist" },
    { label: "FanPulse Tools", href: "#products" },
    { label: "Safety", href: "#" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Partners", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  Legal: [
    { label: "Age Verification", href: "#" },
    { label: "Consent & Ethics", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Privacy", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-[#FF0066]/2 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="mb-4">
              <BrandLogo size="sm" />
            </div>
            <p className="text-white/30 text-sm leading-relaxed">
              Creator-first adult ecosystem
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-[Outfit] text-sm font-bold text-[#FF0066] mb-4 tracking-wide">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/30 hover:text-white/60 text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            &copy; {new Date().getFullYear()} FLESHSESH. 18+ only. No explicit content hosted on this domain.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/20 hover:text-white/40 text-xs transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
