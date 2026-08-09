export function BackgroundEffects() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 size-[34rem] rounded-full bg-orange-600/15 blur-[120px]" />
      <div className="absolute -right-52 top-1/3 size-[38rem] rounded-full bg-lime-400/10 blur-[130px]" />
      <div className="absolute bottom-0 left-1/3 size-[28rem] rounded-full bg-violet-700/10 blur-[120px]" />
      <div className="absolute inset-0 bg-grid opacity-40" />
    </div>
  );
}
