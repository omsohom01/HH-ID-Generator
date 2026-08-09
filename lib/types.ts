export type Format = "pfp" | "builder";

export type PhotoTransform = {
  zoom: number;
  x: number;
  y: number;
};

export type BuilderDetails = {
  name: string;
  role: string;
  tagline: string;
  title: string;
};

export const DEFAULT_TRANSFORM: PhotoTransform = { zoom: 1, x: 0, y: 0 };
