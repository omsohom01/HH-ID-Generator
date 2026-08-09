"use client";

import { useRef, useState } from "react";
import { ImagePlus, LoaderCircle, UploadCloud } from "lucide-react";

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
      <label className="mb-2 block text-xs font-bold uppercase tracking-[.18em] text-white/55">Your photo</label>
      <button type="button" disabled={busy} onClick={() => inputRef.current?.click()}
        onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); const file = e.dataTransfer.files[0]; if (file) onFile(file); }}
        className={`flex min-h-36 w-full flex-col items-center justify-center rounded-2xl border border-dashed p-5 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid disabled:cursor-wait ${dragging ? "border-acid bg-acid/10" : "border-white/20 bg-black/20 hover:border-acid/60 hover:bg-white/[.04]"}`}>
        {busy ? <LoaderCircle className="mb-3 animate-spin text-acid" size={30} /> : hasPhoto ? <ImagePlus className="mb-3 text-acid" size={30} /> : <UploadCloud className="mb-3 text-acid" size={30} />}
        <span className="font-bold">{busy ? "Preparing your photo…" : hasPhoto ? "Replace photo" : "Drop a photo or tap to upload"}</span>
        <span className="mt-1 text-xs text-white/45">JPG, PNG, WebP, HEIC · processed on your device</span>
      </button>
      <input ref={inputRef} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" onChange={(e) => { const file = e.target.files?.[0]; if (file) onFile(file); e.currentTarget.value = ""; }} />
    </div>
  );
}
