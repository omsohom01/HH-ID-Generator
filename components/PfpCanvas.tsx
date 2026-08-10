"use client";

import { forwardRef, useEffect } from "react";
import { renderPfp } from "@/lib/canvas";
import type { PhotoTransform } from "@/lib/types";

export const PfpCanvas = forwardRef<HTMLCanvasElement, { image: HTMLImageElement; transform: PhotoTransform }>(function PfpCanvas({ image, transform }, ref) {
  useEffect(() => {
    const canvas = typeof ref === "object" ? ref?.current : null;
    if (!canvas) return;
    void document.fonts.ready.then(() => renderPfp(canvas, image, transform));
  }, [image, transform, ref]);
  return <canvas ref={ref} className="block aspect-square h-auto w-full bg-hh-dark" aria-label="HH Goa PFP preview" />;
});

