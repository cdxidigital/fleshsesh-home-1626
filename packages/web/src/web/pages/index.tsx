import { useState, useCallback } from "react";
import { AgeGate } from "../components/age-gate";
import { Navbar } from "../components/navbar";
import { Hero } from "../components/hero";
import { BrandVision } from "../components/brand-vision";
import { TrustBar } from "../components/trust-bar";
import { LiveProducts } from "../components/live-products";
import { ComingSoon } from "../components/coming-soon";
import { Waitlist } from "../components/waitlist";
import { Footer } from "../components/footer";

export default function Index() {
  const [verified, setVerified] = useState(false);

  const handleVerified = useCallback(() => {
    setVerified(true);
  }, []);

  return (
    <>
      <AgeGate onVerified={handleVerified} />
      {verified && (
        <div className="relative">
          <div className="noise-overlay" />
          <Navbar />
          <Hero />
          <BrandVision />
          <TrustBar />
          <LiveProducts />
          <ComingSoon />
          <Waitlist />
          <Footer />
        </div>
      )}
    </>
  );
}
