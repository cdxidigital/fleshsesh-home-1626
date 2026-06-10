import { useState } from "react";
import { Send, CheckCircle, Loader2 } from "lucide-react";

const roles = [
  "Creator/Performer",
  "Agency/Management",
  "Platform Owner",
  "Developer/Tech",
  "Other",
];

const regions = [
  "North America",
  "South America",
  "Europe",
  "Asia",
  "Africa",
  "Oceania",
];

const interests = [
  "Creator Tools",
  "Privacy Features",
  "Earnings Management",
  "Safety Tools",
  "Booking Management",
  "Content Management",
  "Analytics",
];

export function Waitlist() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <section id="waitlist" className="relative py-32 overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <div className="glass-card rounded-3xl p-14 gradient-border">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-400" />
            </div>
            <h3 className="font-[Outfit] text-3xl font-bold text-white mb-4">
              You're on the list!
            </h3>
            <p className="text-white/50 text-lg">
              We'll notify you when new products launch. Welcome to the FLESHSESH ecosystem.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FF0066]/3 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <div className="glass-card rounded-3xl p-8 md:p-12 gradient-border">
          <h3 className="font-[Outfit] text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Join the Waitlist</span>
          </h3>
          <p className="text-white/40 text-sm mb-10">
            Be the first to know when FLESHSESH Products launches
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-white/70 text-sm font-medium mb-2">
                Email Address <span className="text-[#FF0066]">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF0066]/50 focus:ring-1 focus:ring-[#FF0066]/20 transition-all duration-300 text-sm"
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-white/70 text-sm font-medium mb-2">
                Your Role <span className="text-[#FF0066]">*</span>
              </label>
              <select
                required
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white/60 focus:outline-none focus:border-[#FF0066]/50 focus:ring-1 focus:ring-[#FF0066]/20 transition-all duration-300 text-sm appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#111]">Select your role</option>
                {roles.map((role) => (
                  <option key={role} value={role} className="bg-[#111]">
                    {role}
                  </option>
                ))}
              </select>
            </div>

            {/* Region */}
            <div>
              <label className="block text-white/70 text-sm font-medium mb-2">
                Region <span className="text-[#FF0066]">*</span>
              </label>
              <select
                required
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white/60 focus:outline-none focus:border-[#FF0066]/50 focus:ring-1 focus:ring-[#FF0066]/20 transition-all duration-300 text-sm appearance-none cursor-pointer"
              >
                <option value="" className="bg-[#111]">Select your region</option>
                {regions.map((region) => (
                  <option key={region} value={region} className="bg-[#111]">
                    {region}
                  </option>
                ))}
              </select>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-white/70 text-sm font-medium mb-3">
                What interests you most?
              </label>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-300 ${
                      selectedInterests.includes(interest)
                        ? "bg-[#FF0066] text-white"
                        : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/70 border border-white/10"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-white/70 text-sm font-medium mb-2">
                Additional Notes <span className="text-white/30">(Optional)</span>
              </label>
              <textarea
                rows={3}
                placeholder="Tell us what you're looking for..."
                className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF0066]/50 focus:ring-1 focus:ring-[#FF0066]/20 transition-all duration-300 text-sm resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#FF0066] hover:bg-[#FF3385] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 btn-glow flex items-center justify-center gap-2 text-sm tracking-wide"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Join Waitlist
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
