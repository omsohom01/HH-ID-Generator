export type Format = "pfp" | "builder";

export type PhotoTransform = {
  zoom: number;
  x: number;
  y: number;
};

export type BuilderDetails = {
  name: string;
  role: string;
  team: string;
  xHandle: string;
  builderClass: string;
};

export const DEFAULT_TRANSFORM: PhotoTransform = { zoom: 1, x: 0, y: 0 };

export function normalizeXHandle(handle: string): string {
  const trimmed = handle.trim();
  if (!trimmed) return "";
  return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
}

