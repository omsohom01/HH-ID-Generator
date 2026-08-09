"use client";

import { useCallback, useRef, useState } from "react";
import { ArrowDown, LockKeyhole, Sparkles, Terminal, Waves } from "lucide-react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { BuilderCardCanvas } from "@/components/BuilderCardCanvas";
import { BuilderForm } from "@/components/BuilderForm";
import { FormatSelector } from "@/components/FormatSelector";
import { ImageEditor } from "@/components/ImageEditor";
import { PfpCanvas } from "@/components/PfpCanvas";
import { PhotoUploader } from "@/components/PhotoUploader";
import { ResultActions } from "@/components/ResultActions";
import { getBuilderTitle } from "@/lib/builderTitles";
import { canvasToBlob, downloadBlob, slugify } from "@/lib/download";
import { normalizeImage } from "@/lib/image";
import { shareGraphic } from "@/lib/share";
import { DEFAULT_TRANSFORM, type BuilderDetails, type Format, type PhotoTransform } from "@/lib/types";

type Photo = { file: File; url: string; image: HTMLImageElement };

export default function Home() {
  const [format, setFormat] = useState<Format>("pfp");
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [transform, setTransform] = useState<PhotoTransform>(DEFAULT_TRANSFORM);
  const [details, setDetails] = useState<BuilderDetails>({ name: "", role: "", tagline: "", title: "Builder in Motion" });
  const [busy, setBusy] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }, []);

  const invalidate = () => setGenerated(null);
  const handleFile = async (file: File) => {
    setBusy(true); setError(""); invalidate();
    try {
      const next = await normalizeImage(file);
      if (photo) URL.revokeObjectURL(photo.url);
      setPhoto(next);
      setTransform(DEFAULT_TRANSFORM);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn't read that image.");
    } finally { setBusy(false); }
  };

  const updateDetails = (next: BuilderDetails) => {
    const roleChanged = next.role !== details.role;
    setDetails({ ...next, title: roleChanged ? getBuilderTitle(next.role) : next.title });
    invalidate();
  };

  const filename = format === "pfp" ? `hh-goa-2026-${slugify(details.name || "frame")}.png` : `hh-goa-builder-${slugify(details.name)}.png`;
  const caption = format === "pfp"
    ? "Frame locked. Builder mode on. ⚡\n\nI’m heading into HH Goa 2026 ready to hack, build and ship.\n\n#FrameInGoa"
    : `Builder identity unlocked. ⚡\n\n${details.name}\n${details.title}\n\nSee you at HH Goa 2026.\n\n#FrameInGoa`;
  const canGenerate = Boolean(photo && (format === "pfp" || (details.name.trim() && details.role.trim())));

  const generate = async () => {
    if (!canvasRef.current || !canGenerate) return;
    setGenerating(true); setError("");
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 420));
      const blob = await canvasToBlob(canvasRef.current);
      setGenerated(blob);
      notify("Graphic generated — looking sharp.");
    } catch { setError("Canvas export failed. Please try a different photo."); }
    finally { setGenerating(false); }
  };

  const reset = () => {
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto(null); setGenerated(null); setTransform(DEFAULT_TRANSFORM); setError("");
    setDetails({ name: "", role: "", tagline: "", title: "Builder in Motion" });
    window.scrollTo({ top: document.querySelector("#studio")?.getBoundingClientRect().top ?? 0, behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundEffects />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3"><span className="grid size-10 place-items-center bg-acid font-display text-sm font-black text-ink">HH</span><span className="font-display text-sm font-black tracking-tight sm:text-base">GOA / 2026</span></div>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-white/45"><span className="size-2 animate-pulse rounded-full bg-acid" /> Builder signal live</div>
      </nav>

      <section className="mx-auto max-w-5xl px-5 pb-16 pt-14 text-center sm:px-8 sm:pb-24 sm:pt-24">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[.2em] text-orange-300"><Sparkles size={13} /> HH Goa shortlisting task</div>
        <h1 className="font-display text-[clamp(3.1rem,10vw,7.8rem)] font-black uppercase leading-[.82] tracking-[-.075em]">
          Frame Yourself<br /><span className="bg-gradient-to-r from-orange-500 via-orange-300 to-acid bg-clip-text text-transparent">In Goa.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-white/60 sm:text-xl">Upload your photo. Get your HH Goa builder identity. Share it with the world.</p>
        <a href="#studio" className="mx-auto mt-10 flex size-12 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-acid hover:text-acid" aria-label="Go to generator"><ArrowDown size={20} /></a>
      </section>

      <section id="studio" className="mx-auto max-w-7xl scroll-mt-6 px-4 pb-24 sm:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 px-1">
          <div><span className="font-mono text-[10px] font-bold uppercase tracking-[.22em] text-acid">{"// Identity forge"}</span><h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">Build your signal</h2></div>
          <div className="flex items-center gap-2 text-xs text-white/40"><LockKeyhole size={14} /> Photos never leave your device</div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[.82fr_1.18fr]">
          <div className="panel space-y-6">
            <FormatSelector value={format} onChange={(next) => { setFormat(next); invalidate(); }} />
            <div className="h-px bg-white/10" />
            <PhotoUploader busy={busy} hasPhoto={Boolean(photo)} onFile={handleFile} />
            {error && <p role="alert" className="rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</p>}
            {format === "builder" && <BuilderForm value={details} onChange={updateDetails} />}
            <div className="hidden lg:block"><ResultActions generated={Boolean(generated)} generating={generating} canGenerate={canGenerate} onGenerate={generate} onDownload={() => { if (generated) { downloadBlob(generated, filename); notify("Saved to your downloads."); } }} onShare={async () => { if (!generated) return; try { const mode = await shareGraphic(generated, filename, caption); notify(mode === "x" ? "Graphic saved — attach it to your post on X." : "Share sheet opened."); } catch { /* Native share cancellation is not an error. */ } }} onReset={reset} /></div>
          </div>

          <div className="panel lg:sticky lg:top-5">
            <div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-white/55"><Terminal size={15} className="text-acid" /> Live output</div><span className="font-mono text-[10px] text-white/35">{format === "pfp" ? "1080 × 1080" : "1200 × 1500"} PNG</span></div>
            {photo ? (
              <ImageEditor transform={transform} onChange={(next) => { setTransform(next); invalidate(); }}>
                {format === "pfp" ? <PfpCanvas ref={canvasRef} image={photo.image} transform={transform} /> : <BuilderCardCanvas ref={canvasRef} image={photo.image} transform={transform} details={details} />}
              </ImageEditor>
            ) : <PreviewPlaceholder format={format} />}
            <div className="mt-5 lg:hidden"><ResultActions generated={Boolean(generated)} generating={generating} canGenerate={canGenerate} onGenerate={generate} onDownload={() => { if (generated) { downloadBlob(generated, filename); notify("Saved to your downloads."); } }} onShare={async () => { if (!generated) return; try { const mode = await shareGraphic(generated, filename, caption); notify(mode === "x" ? "Graphic saved — attach it to your post on X." : "Share sheet opened."); } catch {} }} onReset={reset} /></div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-xs text-white/35 sm:flex-row"><span>HH GOA 2026 · BUILT FOR BUILDERS</span><span className="flex items-center gap-2"><Waves size={14} className="text-orange-400" /> Goa beach × hacker house × shipping energy</span></div></footer>
      {toast && <div role="status" className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 animate-pop rounded-xl border border-acid/30 bg-[#151810]/95 px-4 py-3 text-center text-sm font-bold text-acid shadow-2xl backdrop-blur">{toast}</div>}
    </main>
  );
}

function PreviewPlaceholder({ format }: { format: Format }) {
  return (
    <div className={`relative grid overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d09] ${format === "pfp" ? "aspect-square" : "aspect-[4/5]"}`}>
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="absolute inset-x-[8%] top-[11%] h-[63%] rounded-2xl border border-dashed border-white/15 bg-gradient-to-br from-white/[.06] to-transparent" />
      <div className="relative m-auto max-w-xs px-8 text-center"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-acid/10 text-acid"><Sparkles size={25} /></span><p className="mt-4 font-display text-xl font-bold">Your frame appears here</p><p className="mt-2 text-sm leading-6 text-white/40">Upload a photo to activate the live canvas editor.</p></div>
      <div className="absolute inset-x-[6%] bottom-[5%] flex justify-between font-mono text-[9px] uppercase tracking-widest text-white/25"><span>HACK · BUILD · SHIP</span><span>#FRAMEINGOA</span></div>
    </div>
  );
}
