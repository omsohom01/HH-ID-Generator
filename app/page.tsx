"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, LockKeyhole, Shield, Sparkles, Terminal, Zap } from "lucide-react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { BuilderCardCanvas } from "@/components/BuilderCardCanvas";
import { BuilderForm } from "@/components/BuilderForm";
import { FormatSelector } from "@/components/FormatSelector";
import { HeroBadgePreview } from "@/components/HeroBadgePreview";
import { ImageEditor } from "@/components/ImageEditor";
import { PfpCanvas } from "@/components/PfpCanvas";
import { PhotoUploader } from "@/components/PhotoUploader";
import { ResultActions } from "@/components/ResultActions";
import { getBuilderClass } from "@/lib/builderTitles";
import { canvasToBlob, downloadBlob, slugify } from "@/lib/download";
import { normalizeImage } from "@/lib/image";
import { shareGraphic } from "@/lib/share";
import { DEFAULT_TRANSFORM, type BuilderDetails, type Format, type PhotoTransform } from "@/lib/types";

type Photo = { file: File; url: string; image: HTMLImageElement };

const DEFAULT_DETAILS: BuilderDetails = {
  name: "",
  role: "",
  team: "",
  xHandle: "",
  builderClass: "",
};

export default function Home() {
  const [format, setFormat] = useState<Format>("pfp");
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [transform, setTransform] = useState<PhotoTransform>(DEFAULT_TRANSFORM);
  const [details, setDetails] = useState<BuilderDetails>(DEFAULT_DETAILS);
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
    setBusy(true);
    setError("");
    invalidate();
    try {
      const next = await normalizeImage(file);
      if (photo) URL.revokeObjectURL(photo.url);
      setPhoto(next);
      setTransform(DEFAULT_TRANSFORM);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn't read that image.");
    } finally {
      setBusy(false);
    }
  };

  const updateDetails = (next: BuilderDetails) => {
    const roleChanged = next.role !== details.role;
    setDetails({
      ...next,
      builderClass: roleChanged ? getBuilderClass(next.role) : next.builderClass,
    });
    invalidate();
  };

  const filename = format === "pfp"
    ? `hh-goa-2026-${slugify(details.name || "pfp-frame")}.png`
    : `hh-goa-builder-${slugify(details.name || "builder-id")}.png`;

  const caption = format === "pfp"
    ? "Heading to HH Goa 2026! 🌴 Ready to build and ship.\n\n#FrameInGoa"
    : `HH Goa 2026 Builder Pass ⚡\n\n${details.name}\n${details.builderClass || "Builder"}\n\nSee you in Goa.\n\n#FrameInGoa`;

  const canGenerate = Boolean(photo && (format === "pfp" || (details.name.trim() && details.role.trim())));

  const generate = async () => {
    if (!canvasRef.current || !canGenerate) return;
    setGenerating(true);
    setError("");
    try {
      const blob = await canvasToBlob(canvasRef.current);
      setGenerated(blob);
      notify("Graphic generated — looking sharp.");
    } catch {
      setError("Canvas export failed. Please try a different photo.");
    } finally {
      setGenerating(false);
    }
  };

  const reset = () => {
    if (photo) URL.revokeObjectURL(photo.url);
    setPhoto(null);
    setGenerated(null);
    setTransform(DEFAULT_TRANSFORM);
    setError("");
    setDetails(DEFAULT_DETAILS);
    window.scrollTo({ top: document.querySelector("#studio")?.getBoundingClientRect().top ?? 0, behavior: "smooth" });
  };

  return (
    <div className="relative bg-hh-green-dark text-hh-cream">
      <BackgroundEffects />

      {/* MAIN CONTENT SHEET (SCROLLS UPWARD OVER FOOTER WITH ROUNDED LOWER EDGE) */}
      <main className="relative z-10 bg-hh-green rounded-b-[24px] sm:rounded-b-[36px] shadow-2xl border-b-2 border-hh-dark overflow-hidden">
        {/* TOP NAVIGATION BAND */}
        <nav className="border-b-2 border-hh-dark px-4 py-4 sm:px-6 sm:py-5">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <Image
                src="/Hacker house.png"
                alt="Hacker House"
                width={180}
                height={32}
                className="h-6 w-auto sm:h-8"
                priority
              />
              <span className="font-heading text-xl font-extrabold tracking-tight text-hh-cream sm:text-3xl">GOA / 2026</span>
            </div>
            <div className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-hh-yellow">
              <span className="hidden sm:inline">GOA, INDIA · </span>28 — 31 OCT 2026
            </div>
          </div>
        </nav>

        {/* EDITORIAL POSTER HERO */}
        <section className="relative px-4 py-8 sm:px-6 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-7xl space-y-8 sm:space-y-10">
            {/* Asymmetrical Top Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-hh-cream/80">
              <div className="inline-flex items-center gap-2 bg-hh-pink px-2.5 py-1 text-hh-yellow shadow-sm transition-transform hover:scale-105">
                <span>गोवा</span> · <span className="animate-pulse">● TASK 01 LIVE</span>
              </div>
              <div className="text-hh-yellow font-extrabold flex items-center gap-2">
                <span>OPEN TRIAL</span> // <span>IDENTITY GENERATOR</span>
              </div>
            </div>

            {/* Poster Hero Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Main Hero Column */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h1 className="font-heading text-hero-giant font-extrabold uppercase tracking-tight text-hh-cream break-words">
                    FRAME<br />
                    <span className="text-hh-cream">YOURSELF</span><br />
                    <span className="text-hh-yellow">IN GOA.</span>
                  </h1>
                </div>

                <p className="max-w-xl font-mono text-xs sm:text-sm font-bold text-hh-cream/90 leading-relaxed uppercase">
                  Create your official HH Goa 2026 PFP frame &amp; Builder Identity Pass. Broadcast your signal to the world.
                </p>

                {/* Trust & Feature Badges */}
                <div className="flex flex-wrap gap-2 sm:gap-3 font-mono text-[11px] sm:text-xs font-bold uppercase pt-1">
                  <span className="inline-flex items-center gap-1.5 border border-hh-yellow/40 bg-hh-green-dark/70 px-3 py-1.5 text-hh-yellow rounded-sm">
                    <Zap size={13} className="text-hh-pink" /> 100% ON-DEVICE
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-hh-yellow/40 bg-hh-green-dark/70 px-3 py-1.5 text-hh-yellow rounded-sm">
                    <Shield size={13} className="text-hh-pink" /> INSTANT &amp; PRIVATE
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-hh-yellow/40 bg-hh-green-dark/70 px-3 py-1.5 text-hh-cream rounded-sm">
                    OCT 28—31, 2026
                  </span>
                </div>

                {/* Primary Hero CTA Action Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      document.querySelector('#studio')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn-graphic shadow-2xl group w-full sm:w-auto max-w-sm border-2 border-hh-dark"
                  >
                    <span>CREATE YOUR PASS NOW</span>
                    <ArrowDown size={18} className="transition-transform group-hover:translate-y-1" />
                  </button>
                </div>
              </div>

              {/* Right Hero Column: Interactive Teaser Badge Card & Manifesto */}
              <div className="lg:col-span-5 space-y-6">
                {/* Sample Builder Identity Badge Teaser */}
                <HeroBadgePreview />

                {/* Asymmetric Manifesto Card */}
                <div className="border-2 border-hh-dark bg-hh-yellow p-4 sm:p-5 text-hh-green-dark shadow-xl transition-transform hover:-translate-y-1 max-w-sm sm:max-w-md mx-auto">
                  <span className="block font-mono text-xs font-extrabold uppercase tracking-widest text-hh-pink">
                    MANIFESTO
                  </span>
                  <p className="mt-1 font-heading text-xl sm:text-2xl font-black uppercase leading-tight text-hh-green-dark">
                    LESS NOISE.<br />MORE SIGNAL.
                  </p>
                  <p className="mt-2 font-mono text-xs leading-5 opacity-90">
                    Upload your photo. Build your official identity pass. Broadcast your signal to the world for HH Goa 2026.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Hero Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between border-t-2 border-hh-cream/20 pt-4 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-hh-yellow gap-2">
              <span className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-hh-yellow animate-ping" /> BUILD → SHIP → FRAME
              </span>
              <span className="text-hh-cream/70 font-black">HACKER HOUSE GOA 2026</span>
            </div>
          </div>
        </section>

        {/* FULL WIDTH MARQUEE TICKER TRANSITION STRIP */}
        <section className="border-y-2 border-hh-dark bg-hh-yellow py-2.5 text-hh-green-dark">
          <div className="flex overflow-hidden whitespace-nowrap font-mono text-xs sm:text-sm font-extrabold uppercase tracking-widest">
            <div className="flex animate-marquee shrink-0 gap-8">
              <span>TASK 01 // FRAME IN GOA</span> <span>/</span>
              <span>LESS NOISE. MORE SIGNAL.</span> <span>/</span>
              <span>28—31 OCT 2026</span> <span>/</span>
              <span>#FRAMEINGOA</span> <span>/</span>
              <span>HACK → BUILD → SHIP</span> <span>/</span>
              <span>TASK 01 // FRAME IN GOA</span> <span>/</span>
              <span>LESS NOISE. MORE SIGNAL.</span> <span>/</span>
              <span>28—31 OCT 2026</span> <span>/</span>
              <span>#FRAMEINGOA</span> <span>/</span>
              <span>HACK → BUILD → SHIP</span> <span>/</span>
            </div>
            <div className="flex animate-marquee shrink-0 gap-8" aria-hidden>
              <span>TASK 01 // FRAME IN GOA</span> <span>/</span>
              <span>LESS NOISE. MORE SIGNAL.</span> <span>/</span>
              <span>28—31 OCT 2026</span> <span>/</span>
              <span>#FRAMEINGOA</span> <span>/</span>
              <span>HACK → BUILD → SHIP</span> <span>/</span>
              <span>TASK 01 // FRAME IN GOA</span> <span>/</span>
              <span>LESS NOISE. MORE SIGNAL.</span> <span>/</span>
              <span>28—31 OCT 2026</span> <span>/</span>
              <span>#FRAMEINGOA</span> <span>/</span>
              <span>HACK → BUILD → SHIP</span> <span>/</span>
            </div>
          </div>
        </section>

        {/* WORKSPACE - ASYMMETRIC SURFACE SPLIT (NATURAL HEIGHT, NO INTERNAL SCROLLBAR) */}
        <section id="studio" className="scroll-mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-[0.42fr_0.58fr] items-start">
            {/* LEFT: CREAM FORM SURFACE */}
            <div className="flex flex-col justify-between bg-hh-cream p-4 sm:p-7 text-hh-green-dark lg:border-r-2 lg:border-hh-dark">
              <div>
                <div className="mb-5 flex items-center justify-between border-b-2 border-hh-dark/20 pb-3">
                  <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-hh-pink">
                    TASK 01 // CONTROL PANEL
                  </span>
                  <span className="font-mono text-[10px] font-black uppercase tracking-wider text-hh-dark/50">
                    ON-DEVICE PROCESSOR
                  </span>
                </div>

                <h2 className="mb-6 font-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-hh-green-dark leading-none tracking-tight">
                  BUILD YOUR <span className="text-hh-pink">SIGNAL</span>
                </h2>

                <div className="space-y-5">
                  <FormatSelector value={format} onChange={(next) => { setFormat(next); invalidate(); }} />

                  <PhotoUploader busy={busy} hasPhoto={Boolean(photo)} onFile={handleFile} />

                  {error && (
                    <p role="alert" className="border-2 border-red-600 bg-red-100 p-3 font-mono text-xs font-bold text-red-900">
                      {error}
                    </p>
                  )}

                  {format === "builder" && <BuilderForm value={details} onChange={updateDetails} />}
                </div>
              </div>

              <div className="mt-6 hidden lg:block">
                <ResultActions
                  generated={Boolean(generated)}
                  generating={generating}
                  canGenerate={canGenerate}
                  onGenerate={generate}
                  onDownload={() => { if (generated) { downloadBlob(generated, filename); notify("Saved to downloads."); } }}
                  onShare={async () => {
                    if (!generated) return;
                    try {
                      const mode = await shareGraphic(generated, filename, caption);
                      notify(mode === "x" ? "Graphic saved — attach to X." : "Share sheet opened.");
                    } catch {}
                  }}
                  onReset={reset}
                />
              </div>
            </div>

            {/* RIGHT: SATURATED GREEN STUDIO PREVIEW SURFACE (STICKY ON DESKTOP) */}
            <div className="flex flex-col justify-between bg-hh-green p-4 sm:p-7 lg:sticky lg:top-6">
              <div className="flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between border-b-2 border-hh-cream/30 pb-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-hh-yellow">
                    <Terminal size={16} /> LIVE ARTBOARD PREVIEW
                  </div>
                  <span className="font-mono text-xs font-bold uppercase text-hh-cream bg-hh-dark px-2 py-0.5 border border-hh-cream/20">
                    {format === "pfp" ? "1080 × 1080" : "1200 × 1500"} PNG
                  </span>
                </div>

                <div className="py-2 flex items-center justify-center w-full">
                  {photo ? (
                    <div className={`shadow-2xl mx-auto overflow-hidden transition-all duration-300 ${
                      format === "pfp" ? "w-full max-w-[580px] sm:max-w-xl lg:max-w-[640px]" : "w-full max-w-md sm:max-w-lg lg:max-w-xl"
                    }`}>
                      <ImageEditor transform={transform} onChange={(next) => { setTransform(next); invalidate(); }}>
                        {format === "pfp" ? (
                          <PfpCanvas ref={canvasRef} image={photo.image} transform={transform} />
                        ) : (
                          <BuilderCardCanvas ref={canvasRef} image={photo.image} transform={transform} details={details} />
                        )}
                      </ImageEditor>
                    </div>
                  ) : (
                    <div className={`mx-auto w-full transition-all duration-300 ${
                      format === "pfp" ? "max-w-[520px] sm:max-w-lg lg:max-w-xl" : "max-w-md sm:max-w-lg"
                    }`}>
                      <PreviewPlaceholder format={format} />
                    </div>
                  )}
                </div>

                <div className="hidden lg:flex items-center justify-between border-t-2 border-hh-cream/20 pt-3 font-mono text-[11px] font-bold uppercase text-hh-cream/60">
                  <span>LOCAL RENDERING ENGINE</span>
                  <span className="flex items-center gap-1 text-hh-yellow"><LockKeyhole size={12} /> 100% PRIVATE</span>
                </div>
              </div>

              <div className="mt-6 lg:hidden">
                <ResultActions
                  generated={Boolean(generated)}
                  generating={generating}
                  canGenerate={canGenerate}
                  onGenerate={generate}
                  onDownload={() => { if (generated) { downloadBlob(generated, filename); notify("Saved to downloads."); } }}
                  onShare={async () => {
                    if (!generated) return;
                    try {
                      const mode = await shareGraphic(generated, filename, caption);
                      notify(mode === "x" ? "Graphic saved — attach to X." : "Share sheet opened.");
                    } catch {}
                  }}
                  onReset={reset}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ELEGANT CINEMATIC STICKY REVEAL FOOTER (AVENTO STYLE) */}
      <footer className="sticky bottom-0 z-0 flex h-[38vh] min-h-[260px] max-h-[420px] flex-col justify-between bg-hh-green-dark p-5 sm:p-10 lg:p-12 overflow-hidden">
        {/* Subtle Low-Contrast Background Yellow Logo Mask Layer */}
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 overflow-hidden opacity-20 select-none">
          <div
            className="h-full max-h-[75%] w-[clamp(280px,85vw,1100px)] bg-hh-yellow"
            style={{
              maskImage: "url('/Hacker house.png')",
              WebkitMaskImage: "url('/Hacker house.png')",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
              maskPosition: "center",
              WebkitMaskPosition: "center",
              maskSize: "contain",
              WebkitMaskSize: "contain",
            }}
          />
        </div>

        {/* Foreground Content: Top Metadata */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-sm font-extrabold uppercase tracking-widest text-hh-yellow">
          <span>HH GOA // 2026</span>
          <span className="text-hh-cream/80 font-extrabold uppercase tracking-widest">DEVELOPED BY TEAM ASYNC</span>
        </div>

        {/* Foreground Content: Bottom Metadata Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-sm font-extrabold uppercase tracking-widest text-hh-cream/80">
          <span>GOA, INDIA</span>
          <span className="text-hh-yellow font-black">#FRAMEINGOA</span>
          <span>28 — 31 OCT 2026</span>
        </div>
      </footer>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 border-2 border-hh-dark bg-hh-yellow px-4 py-3 text-center font-mono text-xs font-extrabold uppercase tracking-wider text-hh-green-dark shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}

function PreviewPlaceholder({ format }: { format: Format }) {
  return (
    <div className={`relative flex flex-col justify-between border-2 border-hh-cream bg-hh-green-dark p-6 ${format === "pfp" ? "aspect-square" : "aspect-[4/5]"}`}>
      <div className="flex justify-between font-mono text-[11px] font-bold uppercase tracking-widest text-hh-yellow">
        <span>HH GOA 2026</span>
        <span>STUDIO ARTBOARD</span>
      </div>

      <div className="my-auto text-center py-4">
        <span className="mx-auto grid size-12 place-items-center bg-hh-yellow text-hh-green-dark shadow-md">
          <Sparkles size={24} />
        </span>
        <h3 className="mt-4 font-heading text-3xl font-extrabold uppercase text-hh-cream">
          YOUR FRAME<br />APPEARS HERE
        </h3>
        <p className="mt-1.5 font-mono text-xs text-hh-cream/60">
          Upload a photo to activate the live canvas editor.
        </p>
      </div>

      <div className="flex justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-hh-cream/40">
        <span>GOA, INDIA</span>
        <span>#FRAMEINGOA</span>
      </div>
    </div>
  );
}


