"use client";

import { ReactNode, useRef } from "react";
import { Move, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import type { PhotoTransform } from "@/lib/types";

export function ImageEditor({ transform, onChange, children }: { transform: PhotoTransform; onChange: (next: PhotoTransform) => void; children: ReactNode }) {
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  return (
    <div>
      <div className="relative touch-none overflow-hidden rounded-2xl" aria-label="Photo position editor"
        onPointerDown={(e) => { pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (!pointer.current || pointer.current.id !== e.pointerId) return; const rect = e.currentTarget.getBoundingClientRect(); const dx = (e.clientX - pointer.current.x) / rect.width; const dy = (e.clientY - pointer.current.y) / rect.height; pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY }; onChange({ ...transform, x: Math.max(-.75, Math.min(.75, transform.x + dx)), y: Math.max(-.75, Math.min(.75, transform.y + dy)) }); }}
        onPointerUp={() => { pointer.current = null; }} onPointerCancel={() => { pointer.current = null; }}>
        {children}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/65 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white/70 backdrop-blur"><Move size={13} /> Drag to reposition</div>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
        <ZoomOut size={17} className="text-white/50" />
        <input aria-label="Photo zoom" type="range" min="1" max="3" step="0.01" value={transform.zoom} onChange={(e) => onChange({ ...transform, zoom: Number(e.target.value) })} className="accent-acid h-8 min-w-0 flex-1" />
        <ZoomIn size={17} className="text-white/50" />
        <button type="button" onClick={() => onChange({ zoom: 1, x: 0, y: 0 })} className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/5 text-white/65 transition hover:bg-white/10 hover:text-white" aria-label="Reset photo position"><RotateCcw size={17} /></button>
      </div>
    </div>
  );
}
