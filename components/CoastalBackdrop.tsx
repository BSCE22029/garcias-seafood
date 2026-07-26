export default function CoastalBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft sunlit glow, sky-to-water gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50 via-sand-50 to-brand-100" />
      <div className="absolute -left-1/4 top-0 h-[min(55vw,440px)] w-[min(55vw,440px)] animate-float rounded-full bg-brand-200/40 blur-3xl" style={{ animationDuration: "14s" }} />
      <div className="absolute -right-1/4 top-1/4 h-[min(45vw,360px)] w-[min(45vw,360px)] animate-float rounded-full bg-sand-100/60 blur-3xl" style={{ animationDuration: "17s", animationDelay: "2s" }} />

      {/* Soft wave-line dividers along the bottom */}
      <svg className="absolute bottom-0 left-0 right-0 h-24 w-full text-brand-500/10" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="currentColor">
        <path d="M0,64 C300,120 900,8 1200,64 L1200,120 L0,120 Z" />
      </svg>
      <svg className="absolute bottom-0 left-0 right-0 h-16 w-full text-brand-500/15" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="currentColor">
        <path d="M0,84 C400,40 800,110 1200,84 L1200,120 L0,120 Z" />
      </svg>
    </div>
  );
}
