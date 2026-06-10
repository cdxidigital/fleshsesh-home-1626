export function BrandLogo({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  const heights: Record<string, string> = {
    sm: "h-6",
    md: "h-8",
    lg: "h-10",
    xl: "h-14",
  };

  return (
    <img
      src="/logo.png"
      alt="FLESHSESH"
      className={`${heights[size]} w-auto object-contain`}
      draggable={false}
    />
  );
}

export function BrandIcon({ size = "md" }: { size?: "sm" | "md" | "lg" | "xl" }) {
  const heights: Record<string, string> = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
    xl: "h-16 w-16",
  };

  return (
    <img
      src="/favicon-256.png"
      alt="FLESHSESH"
      className={`${heights[size]} object-contain`}
      draggable={false}
    />
  );
}
