export function BackgroundEffects() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-hh-green-dark">
      {/* Radial Spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-hh-green/40 blur-[120px] rounded-full" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-hh-yellow/10 blur-[140px] rounded-full" />

      {/* Tech Grid Pattern */}
      <div className="absolute inset-0 bg-tech-grid opacity-60" />

      {/* Subtle Background Watermark Typography */}
      <div className="absolute top-24 left-10 select-none font-heading text-[18vw] font-black uppercase text-hh-cream/[0.025] leading-none whitespace-nowrap">
        HH GOA 2026
      </div>
    </div>
  );
}



