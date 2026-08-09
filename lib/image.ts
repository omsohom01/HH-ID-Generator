import imageCompression from "browser-image-compression";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

function isHeic(file: File) {
  return /heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
}

export async function normalizeImage(file: File): Promise<{ file: File; url: string; image: HTMLImageElement }> {
  if (!ACCEPTED.includes(file.type.toLowerCase()) && !isHeic(file)) {
    throw new Error("Please choose a JPG, PNG, WebP, HEIC, or HEIF image.");
  }

  let working = file;
  if (isHeic(file)) {
    try {
      const { default: heic2any } = await import("heic2any");
      const converted = await heic2any({ blob: file, toType: "image/jpeg", quality: 0.9 });
      const blob = Array.isArray(converted) ? converted[0] : converted;
      working = new File([blob], file.name.replace(/\.(heic|heif)$/i, ".jpg"), { type: "image/jpeg" });
    } catch {
      throw new Error("We couldn't convert that HEIC photo. Try exporting it as JPG and upload again.");
    }
  }

  if (working.size > 3_000_000) {
    try {
      working = await imageCompression(working, {
        maxSizeMB: 2.5,
        maxWidthOrHeight: 2600,
        useWebWorker: true,
        fileType: working.type === "image/png" ? "image/png" : "image/jpeg",
      });
    } catch {
      // The original image may still be perfectly usable.
    }
  }

  const url = URL.createObjectURL(working);
  const image = new Image();
  image.decoding = "async";
  image.src = url;
  try {
    await image.decode();
  } catch {
    URL.revokeObjectURL(url);
    throw new Error("That image appears to be corrupted or unreadable.");
  }
  return { file: working, url, image };
}
