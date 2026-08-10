"use client";

import { Sparkles, Terminal, ShieldCheck, ArrowRight } from "lucide-react";

export function HeroBadgePreview() {
  const scrollToStudio = () => {
    const el = document.querySelector("#studio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative group w-full max-w-sm sm:max-w-md mx-auto animate-float">
      {/* Glow Backdrop */}
      <div className="absolute -inset-1 bg-gradient-to-r from-hh-yellow via-hh-pink to-hh-yellow opacity-40 blur-md group-hover:opacity-75 transition duration-500 rounded-xl" />

      {/* Main Card Surface */}
      <div className="relative border-2 border-hh-dark bg-hh-green-dark p-4 sm:p-5 text-hh-cream shadow-2xl rounded-lg overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
        {/* Holographic Top Banner */}
        <div className="flex items-center justify-between border-b-2 border-hh-cream/20 pb-3 mb-4">
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs font-black uppercase tracking-widest text-hh-yellow">
            <Terminal size={14} className="text-hh-pink" /> HH GOA 2026 // PASS
          </div>
          <div className="inline-flex items-center gap-1.5 bg-hh-pink px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-black uppercase text-hh-yellow">
            <ShieldCheck size={12} /> VERIFIED PASS
          </div>
        </div>

        {/* Card Inner Grid Layout */}
        <div className="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-3 sm:gap-4 items-center">
          {/* Avatar Teaser Area */}
          <div className="relative aspect-square w-full border-2 border-hh-yellow bg-hh-green overflow-hidden flex flex-col items-center justify-center text-center p-2 group-hover:border-hh-pink transition-colors">
            <div className="absolute inset-0 bg-gradient-to-tr from-hh-dark via-transparent to-hh-yellow/20" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="size-10 sm:size-12 rounded-full border border-hh-yellow/60 bg-hh-dark flex items-center justify-center text-hh-yellow font-black text-sm mb-1 shadow-inner">
                YOU
              </div>
              <span className="font-mono text-[9px] font-bold uppercase text-hh-cream/80 tracking-tight">
                YOUR PHOTO
              </span>
            </div>

            {/* Scanning graphic line */}
            <div className="absolute inset-x-0 h-0.5 bg-hh-yellow/60 animate-scanline pointer-events-none" />
          </div>

          {/* Builder Details Mock */}
          <div className="space-y-1.5 font-mono">
            <div className="text-[10px] font-bold text-hh-pink uppercase tracking-wider">
              BUILDER IDENTITY
            </div>
            <div className="font-heading text-xl sm:text-2xl font-black uppercase text-hh-cream leading-none tracking-tight">
              YOUR NAME
            </div>
            <div className="text-[11px] font-bold text-hh-yellow uppercase">
              SOLANA ARCHITECT
            </div>
            <div className="text-[10px] text-hh-cream/70 uppercase pt-1 border-t border-hh-cream/15 flex items-center justify-between">
              <span>TEAM: INDIE BUILDER</span>
              <span>OCT 2026</span>
            </div>
          </div>
        </div>

        {/* Bottom Interactive CTA Bar inside card */}
        <button
          onClick={scrollToStudio}
          type="button"
          className="mt-4 w-full border border-hh-yellow/50 bg-hh-yellow/10 hover:bg-hh-yellow hover:text-hh-green-dark p-2.5 flex items-center justify-center gap-2 font-mono text-xs font-black uppercase tracking-wider text-hh-yellow transition-all cursor-pointer"
        >
          <Sparkles size={14} /> BUILD YOUR PASS NOW <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
