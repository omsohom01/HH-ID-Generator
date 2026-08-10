import { normalizeXHandle, type BuilderDetails, type PhotoTransform } from "./types";

type Box = { x: number; y: number; w: number; h: number };

export type ResolvedFonts = {
  heading: string;
  mono: string;
};

export function getResolvedFonts(): ResolvedFonts {
  if (typeof window === "undefined") {
    return { heading: "Imbue, serif", mono: "Victor Mono, monospace" };
  }
  const style = getComputedStyle(document.documentElement);
  const heading = style.getPropertyValue("--font-heading").trim() || "Imbue, serif";
  const mono = style.getPropertyValue("--font-mono").trim() || "Victor Mono, monospace";
  return { heading, mono };
}

const HH_GREEN = "#064828";
const HH_GREEN_DARK = "#02160b";
const HH_YELLOW = "#ffe600";
const HH_PINK = "#ff2a85";
const HH_CREAM = "#f6f3e7";

function coverPhoto(ctx: CanvasRenderingContext2D, image: HTMLImageElement, box: Box, t: PhotoTransform) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  const scale = Math.max(box.w / image.naturalWidth, box.h / image.naturalHeight) * t.zoom;
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  const x = box.x + (box.w - w) / 2 + t.x * box.w;
  const y = box.y + (box.h - h) / 2 + t.y * box.h;
  ctx.drawImage(image, x, y, w, h);
  ctx.restore();
}

function baseBackground(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = HH_GREEN;
  ctx.fillRect(0, 0, width, height);
}

function fitHeadingText(ctx: CanvasRenderingContext2D, value: string, maxWidth: number, startSize: number, minSize: number, fonts: ResolvedFonts): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `800 ${size}px ${fonts.heading}`;
    if (ctx.measureText(value).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function fitMonoText(ctx: CanvasRenderingContext2D, value: string, maxWidth: number, startSize: number, minSize: number, fonts: ResolvedFonts, weight = 700): number {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${fonts.mono}`;
    if (ctx.measureText(value).width <= maxWidth) break;
    size -= 1;
  }
  return size;
}

export function renderPfp(canvas: HTMLCanvasElement, image: HTMLImageElement, transform: PhotoTransform) {
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const fonts = getResolvedFonts();

  baseBackground(ctx, 1080, 1080);

  // Outer bold yellow border
  ctx.fillStyle = HH_YELLOW;
  ctx.fillRect(0, 0, 1080, 24);
  ctx.fillRect(0, 1056, 1080, 24);
  ctx.fillRect(0, 0, 24, 1080);
  ctx.fillRect(1056, 0, 24, 1080);

  // Top Banner Block
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.fillRect(40, 40, 1000, 100);

  ctx.font = `800 68px ${fonts.heading}`;
  ctx.fillStyle = HH_YELLOW;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("HH GOA 2026", 64, 114);

  ctx.font = `700 22px ${fonts.mono}`;
  ctx.fillStyle = HH_CREAM;
  ctx.textAlign = "right";
  ctx.fillText("28 — 31 OCT", 1016, 102);

  // Photo Box (Central dominant view)
  const photoBox: Box = { x: 40, y: 156, w: 1000, h: 780 };
  coverPhoto(ctx, image, photoBox, transform);
  ctx.strokeStyle = HH_YELLOW;
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 156, 1000, 780);

  // Bottom Footer Banner
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.fillRect(40, 952, 1000, 88);

  ctx.font = `700 24px ${fonts.mono}`;
  ctx.fillStyle = HH_CREAM;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("GOA, INDIA", 64, 996);

  // #FRAMEINGOA Tag Block
  const tagText = "#FRAMEINGOA";
  ctx.font = `700 24px ${fonts.mono}`;
  const tagW = ctx.measureText(tagText).width + 36;
  const tagX = 1016 - tagW;
  ctx.fillStyle = HH_YELLOW;
  ctx.fillRect(tagX, 974, tagW, 44);
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.textAlign = "center";
  ctx.fillText(tagText, tagX + tagW / 2, 996);
}

export function renderBuilder(canvas: HTMLCanvasElement, image: HTMLImageElement, transform: PhotoTransform, details: BuilderDetails) {
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const fonts = getResolvedFonts();

  // Base saturated green background
  baseBackground(ctx, 1200, 1500);

  // Outer border frame
  ctx.strokeStyle = HH_YELLOW;
  ctx.lineWidth = 16;
  ctx.strokeRect(16, 16, 1168, 1468);

  // Registration crosshairs at 4 corners
  const drawCross = (cx: number, cy: number) => {
    ctx.strokeStyle = HH_YELLOW;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy); ctx.lineTo(cx + 10, cy);
    ctx.moveTo(cx, cy - 10); ctx.lineTo(cx, cy + 10);
    ctx.stroke();
  };
  drawCross(36, 36);
  drawCross(1164, 36);
  drawCross(36, 1464);
  drawCross(1164, 1464);

  // 1. TOP BRAND HEADER BAR (x: 40, y: 40, w: 1120, h: 90)
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.fillRect(40, 40, 1120, 90);
  ctx.strokeStyle = "rgba(246, 243, 231, 0.2)";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, 1120, 90);

  // Yellow HH sticker mark
  ctx.fillStyle = HH_YELLOW;
  ctx.fillRect(60, 56, 56, 56);
  ctx.font = `800 32px ${fonts.heading}`;
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HH", 88, 84);

  // Title: GOA / 2026
  ctx.font = `800 56px ${fonts.heading}`;
  ctx.fillStyle = HH_CREAM;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("GOA / 2026", 132, 102);

  // Right Header Info
  ctx.font = `700 18px ${fonts.mono}`;
  ctx.fillStyle = HH_YELLOW;
  ctx.textAlign = "right";
  ctx.fillText("GOA, INDIA", 1136, 76);
  ctx.font = `500 15px ${fonts.mono}`;
  ctx.fillStyle = "rgba(246, 243, 231, 0.75)";
  ctx.fillText("28 — 31 OCT 2026", 1136, 102);

  // 2. SQUARE DOMINANT PHOTO VIEWPORT (640 × 640 centered at x: 280, y: 140)
  const photoBox: Box = { x: 280, y: 140, w: 640, h: 640 };
  coverPhoto(ctx, image, photoBox, transform);
  ctx.strokeStyle = HH_YELLOW;
  ctx.lineWidth = 6;
  ctx.strokeRect(280, 140, 640, 640);

  // Photo Edge Sticker Badge
  ctx.fillStyle = HH_PINK;
  ctx.fillRect(460, 755, 280, 44);
  ctx.font = `700 16px ${fonts.mono}`;
  ctx.fillStyle = HH_YELLOW;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BUILDER PASS // 2026", 600, 777);

  // 3. PERSON'S NAME (CENTERED IMBUE DISPLAY HEADLINE)
  const rawName = (details.name || "BUILDER NAME").trim().toUpperCase();
  const nameSize = fitHeadingText(ctx, rawName, 1120, 96, 52, fonts);
  ctx.font = `800 ${nameSize}px ${fonts.heading}`;
  ctx.fillStyle = HH_CREAM;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(rawName, 600, 875);

  // 4. CENTERED BUILDER CLASS GRAPHIC BADGE CARD
  const rawClass = (details.builderClass || "AWAITING STACK").trim().toUpperCase();
  const classSize = fitHeadingText(ctx, rawClass, 1040, 56, 32, fonts);
  const blockY = 905;
  const blockH = 92;

  // Dark green card body with pink stroke outline & double accent bars
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.fillRect(40, blockY, 1120, blockH);
  ctx.strokeStyle = details.builderClass ? HH_PINK : "rgba(246, 243, 231, 0.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, blockY, 1120, blockH);

  // Accent side ticks
  ctx.fillStyle = details.builderClass ? HH_PINK : HH_YELLOW;
  ctx.fillRect(40, blockY, 12, blockH);
  ctx.fillRect(1148, blockY, 12, blockH);

  ctx.font = `700 14px ${fonts.mono}`;
  ctx.fillStyle = "rgba(246, 243, 231, 0.85)";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("BUILDER CLASS //", 600, blockY + 12);

  ctx.font = `800 ${classSize}px ${fonts.heading}`;
  ctx.fillStyle = details.builderClass ? HH_YELLOW : "rgba(246, 243, 231, 0.5)";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(rawClass, 600, blockY + blockH - 16);

  // 5. LARGER STRUCTURED METADATA PANEL (x: 40, y: 1015, w: 1120, h: 325)
  const metaY = 1015;
  const metaH = 325;

  ctx.fillStyle = HH_GREEN_DARK;
  ctx.fillRect(40, metaY, 1120, metaH);
  ctx.strokeStyle = "rgba(246, 243, 231, 0.3)";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, metaY, 1120, metaH);

  // Column Split Line
  ctx.strokeStyle = "rgba(246, 243, 231, 0.2)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(600, metaY + 20);
  ctx.lineTo(600, metaY + metaH - 20);
  ctx.stroke();

  // Horizontal Divider inside Card
  ctx.beginPath();
  ctx.moveTo(60, metaY + 160);
  ctx.lineTo(1100, metaY + 160);
  ctx.stroke();

  // TOP-LEFT: ROLE / STACK (EVEN LARGER FONT)
  ctx.font = `700 18px ${fonts.mono}`;
  ctx.fillStyle = "rgba(246, 243, 231, 0.9)";
  ctx.textAlign = "left";
  ctx.fillText("ROLE / STACK", 72, metaY + 40);
  const rawRole = (details.role || "—").trim().toUpperCase();
  const roleSize = fitMonoText(ctx, rawRole, 480, 32, 20, fonts, 800);
  ctx.font = `800 ${roleSize}px ${fonts.mono}`;
  ctx.fillStyle = HH_YELLOW;
  ctx.fillText(rawRole, 72, metaY + 88);

  // TOP-RIGHT: X HANDLE (EVEN LARGER FONT)
  ctx.font = `700 18px ${fonts.mono}`;
  ctx.fillStyle = "rgba(246, 243, 231, 0.9)";
  ctx.fillText("X HANDLE", 632, metaY + 40);
  const xText = details.xHandle.trim() ? normalizeXHandle(details.xHandle) : "—";
  const xSize = fitMonoText(ctx, xText, 460, 32, 20, fonts, 800);
  ctx.font = `800 ${xSize}px ${fonts.mono}`;
  ctx.fillStyle = HH_YELLOW;
  ctx.fillText(xText, 632, metaY + 88);

  // BOTTOM-LEFT: TEAM / PROJECT (EVEN LARGER FONT)
  ctx.font = `700 18px ${fonts.mono}`;
  ctx.fillStyle = "rgba(246, 243, 231, 0.9)";
  ctx.fillText("TEAM / PROJECT", 72, metaY + 200);
  const teamText = (details.team.trim() || "INDEPENDENT BUILDER").toUpperCase();
  const teamSize = fitMonoText(ctx, teamText, 480, 32, 20, fonts, 800);
  ctx.font = `800 ${teamSize}px ${fonts.mono}`;
  ctx.fillStyle = HH_CREAM;
  ctx.fillText(teamText, 72, metaY + 248);

  // BOTTOM-RIGHT: PASSPORT / EVENT STATUS (EVEN LARGER FONT)
  ctx.font = `700 18px ${fonts.mono}`;
  ctx.fillStyle = "rgba(246, 243, 231, 0.9)";
  ctx.fillText("VERIFIED CREATIVE PASS", 632, metaY + 200);
  ctx.font = `800 28px ${fonts.mono}`;
  ctx.fillStyle = HH_CREAM;
  ctx.fillText("HH-GOA-2026-PASS", 632, metaY + 248);

  // 6. POSTER FOOTER BAND
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.fillRect(40, 1360, 1120, 80);
  ctx.strokeStyle = "rgba(246, 243, 231, 0.2)";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 1360, 1120, 80);

  ctx.font = `700 18px ${fonts.mono}`;
  ctx.fillStyle = HH_CREAM;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("LESS NOISE. MORE SIGNAL.", 72, 1400);

  const badgeText = "#FRAMEINGOA";
  ctx.font = `700 19px ${fonts.mono}`;
  const bw = ctx.measureText(badgeText).width + 36;
  const bx = 1136 - bw;
  ctx.fillStyle = HH_YELLOW;
  ctx.fillRect(bx, 1378, bw, 44);
  ctx.fillStyle = HH_GREEN_DARK;
  ctx.textAlign = "center";
  ctx.fillText(badgeText, bx + bw / 2, 1400);
}


