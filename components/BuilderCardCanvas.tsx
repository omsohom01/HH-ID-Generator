"use client";

import { forwardRef, useEffect } from "react";
import { renderBuilder } from "@/lib/canvas";
import type { BuilderDetails, PhotoTransform } from "@/lib/types";

export const BuilderCardCanvas = forwardRef<HTMLCanvasElement, { image: HTMLImageElement; transform: PhotoTransform; details: BuilderDetails }>(function BuilderCardCanvas({ image, transform, details }, ref) {
  useEffect(() => {
    const canvas = typeof ref === "object" ? ref?.current : null;
    if (!canvas) return;
    void document.fonts.ready.then(() => renderBuilder(canvas, image, transform, details));
  }, [image, transform, details, ref]);
  return <canvas ref={ref} className="block aspect-[4/5] h-auto w-full bg-hh-dark" aria-label="HH Goa Builder ID preview" />;
});

