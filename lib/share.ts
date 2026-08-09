import { downloadBlob } from "./download";

export async function shareGraphic(blob: Blob, filename: string, text: string): Promise<"native" | "x"> {
  const file = new File([blob], filename, { type: "image/png" });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], text, title: "HH Goa 2026" });
    return "native";
  }
  downloadBlob(blob, filename);
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  return "x";
}
