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
      <button type="button" disabled={!canGenerate || generating} onClick={onGenerate} className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-40">
        {generating ? <><span className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" /> Locking frame…</> : <>Generate graphic <ExternalLink size={18} /></>}
      </button>
    );
  }
  return (
    <div className="animate-pop space-y-3 rounded-2xl border border-acid/30 bg-acid/[.06] p-4">
      <div className="flex items-center gap-2 text-sm font-bold text-acid"><span className="grid size-6 place-items-center rounded-full bg-acid text-xs text-ink">✓</span> Builder mode unlocked</div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={onDownload} className="button-primary"><Download size={18} /> Download image</button>
        <button type="button" onClick={onShare} className="button-secondary"><Share2 size={18} /> Share</button>
      </div>
      <button type="button" onClick={onReset} className="flex min-h-11 w-full items-center justify-center gap-2 text-sm font-bold text-white/55 transition hover:text-white"><RotateCcw size={15} /> Create another</button>
    </div>
  );
}
