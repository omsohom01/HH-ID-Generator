"use client";

import { ReactNode, useRef } from "react";
import { Move, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import type { PhotoTransform } from "@/lib/types";

export function ImageEditor({ transform, onChange, children }: { transform: PhotoTransform; onChange: (next: PhotoTransform) => void; children: ReactNode }) {
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);
  return (
    <div className="space-y-3">
      {/* DRAG INSTRUCTION OUTSIDE ARTBOARD */}
      <div className="flex items-center justify-between font-mono text-xs font-extrabold uppercase tracking-widest text-hh-yellow">
        <span className="flex items-center gap-1.5">
          <Move size={14} className="text-hh-pink" /> ↔ DRAG IMAGE TO REPOSITION
        </span>
        <span className="text-hh-cream/50 text-[10px] hidden sm:inline">TOUCH / MOUSE DRAG</span>
      </div>

      {/* CANVAS ARTBOARD CONTAINER */}
      <div className="relative touch-none overflow-hidden border-2 border-hh-cream shadow-2xl cursor-grab active:cursor-grabbing" aria-label="Photo position editor"
        onPointerDown={(e) => { pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (!pointer.current || pointer.current.id !== e.pointerId) return; const rect = e.currentTarget.getBoundingClientRect(); const dx = (e.clientX - pointer.current.x) / rect.width; const dy = (e.clientY - pointer.current.y) / rect.height; pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY }; onChange({ ...transform, x: Math.max(-.75, Math.min(.75, transform.x + dx)), y: Math.max(-.75, Math.min(.75, transform.y + dy)) }); }}
        onPointerUp={() => { pointer.current = null; }} onPointerCancel={() => { pointer.current = null; }}>
        {children}
      </div>

      {/* ZOOM CONTROLS BELOW CANVAS */}
      <div className="flex items-center gap-3 border-2 border-hh-cream bg-hh-green-dark p-2.5 sm:p-3 shadow-md">
        <ZoomOut size={16} className="text-hh-cream/70 shrink-0" />
        <input aria-label="Photo zoom" type="range" min="1" max="3" step="0.01" value={transform.zoom} onChange={(e) => onChange({ ...transform, zoom: Number(e.target.value) })} className="h-2 flex-1 accent-hh-yellow bg-hh-green cursor-pointer" />
        <ZoomIn size={16} className="text-hh-cream/70 shrink-0" />
        <button type="button" onClick={() => onChange({ zoom: 1, x: 0, y: 0 })} className="grid size-9 shrink-0 place-items-center border border-hh-dark bg-hh-yellow text-hh-green-dark transition-all duration-200 hover:bg-hh-cream hover:scale-105 active:scale-95 cursor-pointer" aria-label="Reset photo position">
          <RotateCcw size={15} />
        </button>
      </div>
    </div>
  );
}


