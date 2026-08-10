"use client";

import { Download, ExternalLink, RotateCcw, Share2 } from "lucide-react";

type Props = {
  generated: boolean;
  generating: boolean;
  canGenerate: boolean;
  onGenerate: () => void;
  onDownload: () => void;
  onShare: () => void;
  onReset: () => void;
};

export function ResultActions({ generated, generating, canGenerate, onGenerate, onDownload, onShare, onReset }: Props) {
  if (!generated) {
    return (
      <button
        type="button"
        disabled={!canGenerate || generating}
        onClick={onGenerate}
        className="btn-graphic disabled:cursor-not-allowed disabled:opacity-40"
      >
        {generating ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-hh-green-dark/30 border-t-hh-green-dark" />
            GENERATING SIGNAL…
          </>
        ) : (
          <>
            BUILD MY ID <ExternalLink size={18} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
    );
  }

  return (
    <div className="animate-pop space-y-3 border-2 border-hh-dark bg-hh-yellow p-4 text-hh-green-dark shadow-xl">
      <div className="flex items-center justify-between border-b-2 border-hh-dark pb-2 font-mono text-xs font-extrabold uppercase tracking-wider">
        <span className="flex items-center gap-1.5"><span className="size-2 animate-pulse rounded-full bg-hh-pink" /> FRAME READY // STATUS: OK</span>
        <span className="bg-hh-pink px-2 py-0.5 text-[10px] text-hh-yellow font-black">2026</span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <button type="button" onClick={onDownload} className="flex min-h-11 items-center justify-center gap-2 bg-hh-dark font-mono text-xs font-extrabold uppercase tracking-wider text-hh-yellow transition-all duration-200 hover:bg-hh-green-dark hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
          <Download size={15} /> DOWNLOAD PNG
        </button>
        <button type="button" onClick={onShare} className="flex min-h-11 items-center justify-center gap-2 border-2 border-hh-dark bg-transparent font-mono text-xs font-extrabold uppercase tracking-wider text-hh-dark transition-all duration-200 hover:bg-hh-dark hover:text-hh-yellow hover:-translate-y-0.5 active:translate-y-0 cursor-pointer">
          <Share2 size={15} /> SHARE TO X
        </button>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="flex w-full items-center justify-center gap-1.5 pt-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-hh-dark/80 transition-colors duration-200 hover:text-hh-pink cursor-pointer"
      >
        <RotateCcw size={13} /> CREATE ANOTHER FRAME
      </button>
    </div>
  );
}


