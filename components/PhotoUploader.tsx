"use client";

import { useRef, useState } from "react";
import { ArrowDown, ImagePlus, LoaderCircle } from "lucide-react";

type Props = {
  busy: boolean;
  hasPhoto: boolean;
  onFile: (file: File) => void;
};

export function PhotoUploader({ busy, hasPhoto, onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div>
      <span className="mb-1.5 block font-mono text-[11px] font-extrabold uppercase tracking-wider text-hh-dark/70">
        PHOTO UPLOAD *
      </span>
      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); const file = e.dataTransfer.files[0]; if (file) onFile(file); }}
        className={`group relative flex min-h-32 w-full flex-col items-center justify-center border-2 border-hh-dark p-4 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-dark disabled:cursor-wait ${
          dragging
            ? "scale-[1.02] bg-hh-yellow text-hh-green-dark border-dashed border-hh-pink shadow-xl"
            : hasPhoto
            ? "bg-hh-dark text-hh-cream hover:bg-hh-green-dark hover:scale-[1.005]"
            : "bg-hh-yellow/20 text-hh-dark hover:bg-hh-yellow/40 hover:scale-[1.005]"
        }`}
      >
        {busy ? (
          <LoaderCircle className="mb-2 animate-spin text-hh-yellow" size={26} />
        ) : hasPhoto ? (
          <ImagePlus className="mb-2 text-hh-yellow transition-transform duration-200 group-hover:scale-110" size={26} />
        ) : (
          <ArrowDown className="mb-2 text-hh-pink transition-transform duration-300 group-hover:translate-y-1" size={26} />
        )}
        <span className="font-heading text-2xl sm:text-3xl font-extrabold uppercase leading-none tracking-tight">
          {busy ? "PREPARING PHOTO…" : hasPhoto ? "REPLACE PHOTO" : "DROP YOUR FACE HERE ↓"}
        </span>
        <span className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-widest opacity-75">
          JPG · PNG · WEBP · HEIC (ON-DEVICE)
        </span>
      </button>
      <input
        ref={inputRef}
        className="sr-only"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
        onChange={(e) => { const file = e.target.files?.[0]; if (file) onFile(file); e.currentTarget.value = ""; }}
      />
    </div>
  );
}


