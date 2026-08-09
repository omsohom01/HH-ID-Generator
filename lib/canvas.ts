import type { BuilderDetails, PhotoTransform } from "./types";

type Box = { x: number; y: number; w: number; h: number };

const INK = "#070806";
const ACID = "#c7ff2f";
const ORANGE = "#ff5a1f";
const CREAM = "#f5f2df";

function rr(ctx: CanvasRenderingContext2D, box: Box, radius: number) {
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, radius);
}

function coverPhoto(ctx: CanvasRenderingContext2D, image: HTMLImageElement, box: Box, t: PhotoTransform, radius = 0) {
  ctx.save();
  rr(ctx, box, radius);
  ctx.clip();
  ctx.fillStyle = "#171914";
  ctx.fillRect(box.x, box.y, box.w, box.h);
  const scale = Math.max(box.w / image.naturalWidth, box.h / image.naturalHeight) * t.zoom;
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  const x = box.x + (box.w - w) / 2 + t.x * box.w;
  const y = box.y + (box.h - h) / 2 + t.y * box.h;
  ctx.drawImage(image, x, y, w, h);
  const shade = ctx.createLinearGradient(0, box.y, 0, box.y + box.h);
  shade.addColorStop(0, "rgba(7,8,6,.04)");
  shade.addColorStop(0.72, "rgba(7,8,6,0)");
  shade.addColorStop(1, "rgba(7,8,6,.28)");
  ctx.fillStyle = shade;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.restore();
}

function base(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, width, height);
  const glow = ctx.createRadialGradient(width * .82, height * .04, 0, width * .82, height * .04, width * .8);
  glow.addColorStop(0, "rgba(255,90,31,.35)");
  glow.addColorStop(.42, "rgba(115,38,150,.12)");
  glow.addColorStop(1, "rgba(7,8,6,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(199,255,47,.08)";
  ctx.lineWidth = 1;
  const gap = 54;
  for (let x = 0; x <= width; x += gap) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
  }
  for (let y = 0; y <= height; y += gap) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
  }
  ctx.fillStyle = "rgba(255,255,255,.035)";
  for (let i = 0; i < 900; i += 1) {
    const x = (i * 73) % width;
    const y = (i * 181) % height;
    ctx.fillRect(x, y, 1.2, 1.2);
  }
}

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, color = CREAM, weight = 700, align: CanvasTextAlign = "left", family = "Space Grotesk") {
  ctx.font = `${weight} ${size}px ${family}, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

function trackedText(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, spacing: number, color: string) {
  ctx.font = `700 ${size}px JetBrains Mono, monospace`;
  ctx.fillStyle = color;
  ctx.textAlign = "left";
  let cursor = x;
  for (const char of value) {
    ctx.fillText(char, cursor, y);
    cursor += ctx.measureText(char).width + spacing;
  }
}

function fitText(ctx: CanvasRenderingContext2D, value: string, maxWidth: number, start: number, min: number, weight = 800, family = "Syne") {
  let size = start;
  while (size > min) {
    ctx.font = `${weight} ${size}px ${family}, sans-serif`;
    if (ctx.measureText(value).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function corners(ctx: CanvasRenderingContext2D, box: Box, size = 42) {
  ctx.strokeStyle = ACID;
  ctx.lineWidth = 6;
  const points = [
    [box.x, box.y, 1, 1], [box.x + box.w, box.y, -1, 1],
    [box.x, box.y + box.h, 1, -1], [box.x + box.w, box.y + box.h, -1, -1],
  ];
  for (const [x, y, dx, dy] of points) {
    ctx.beginPath(); ctx.moveTo(x + dx * size, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * size); ctx.stroke();
  }
}

function pill(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, bg: string, fg: string) {
  ctx.font = "700 22px JetBrains Mono, monospace";
  const w = ctx.measureText(value).width + 36;
  ctx.fillStyle = bg;
  rr(ctx, { x, y, w, h: 42 }, 21);
  ctx.fill();
  text(ctx, value, x + 18, y + 29, 22, fg, 700, "left", "JetBrains Mono");
  return w;
}

export function renderPfp(canvas: HTMLCanvasElement, image: HTMLImageElement, transform: PhotoTransform) {
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  base(ctx, 1080, 1080);
  const photo = { x: 78, y: 130, w: 924, h: 810 };
  ctx.shadowColor = "rgba(199,255,47,.22)";
  ctx.shadowBlur = 30;
  coverPhoto(ctx, image, photo, transform, 22);
  ctx.shadowBlur = 0;

  const topGradient = ctx.createLinearGradient(70, 0, 1010, 0);
  topGradient.addColorStop(0, ORANGE);
  topGradient.addColorStop(.55, "#ff8a2a");
  topGradient.addColorStop(1, ACID);
  ctx.fillStyle = topGradient;
  ctx.fillRect(52, 42, 976, 68);
  text(ctx, "HH GOA", 82, 91, 42, INK, 900, "left", "Syne");
  text(ctx, "2026", 998, 91, 42, INK, 900, "right", "Syne");

  ctx.strokeStyle = "rgba(245,242,223,.9)";
  ctx.lineWidth = 3;
  rr(ctx, photo, 22); ctx.stroke();
  corners(ctx, { x: 54, y: 106, w: 972, h: 858 }, 38);

  ctx.fillStyle = INK;
  ctx.fillRect(52, 924, 976, 110);
  ctx.strokeStyle = ACID;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(52, 924); ctx.lineTo(1028, 924); ctx.stroke();
  trackedText(ctx, "HACK • BUILD • SHIP", 80, 984, 27, 4, CREAM);
  pill(ctx, "#FRAMEINGOA", 783, 953, ACID, INK);
  text(ctx, "15.2993° N / 74.1240° E", 80, 1020, 17, "rgba(245,242,223,.55)", 600, "left", "JetBrains Mono");

  ctx.save();
  ctx.translate(1024, 530);
  ctx.rotate(Math.PI / 2);
  trackedText(ctx, "BUILDER MODE // ACTIVE", -150, 0, 15, 3, "rgba(199,255,47,.75)");
  ctx.restore();
}

export function renderBuilder(canvas: HTMLCanvasElement, image: HTMLImageElement, transform: PhotoTransform, details: BuilderDetails) {
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  base(ctx, 1200, 1500);

  ctx.fillStyle = ACID;
  ctx.fillRect(48, 42, 1104, 10);
  text(ctx, "HH GOA 2026", 70, 126, 54, CREAM, 900, "left", "Syne");
  pill(ctx, "BUILDER PASS", 889, 78, ORANGE, INK);
  trackedText(ctx, "ACCESS: ALL AREAS / STATUS: BUILDING", 72, 168, 17, 2, "rgba(199,255,47,.8)");

  const photo = { x: 70, y: 210, w: 1060, h: 670 };
  coverPhoto(ctx, image, photo, transform, 26);
  ctx.strokeStyle = CREAM;
  ctx.lineWidth = 3;
  rr(ctx, photo, 26); ctx.stroke();
  corners(ctx, { x: 52, y: 192, w: 1096, h: 706 }, 48);

  ctx.fillStyle = ORANGE;
  ctx.beginPath(); ctx.moveTo(70, 842); ctx.lineTo(490, 842); ctx.lineTo(450, 880); ctx.lineTo(70, 880); ctx.closePath(); ctx.fill();
  trackedText(ctx, "FRAME IN GOA // 026", 96, 870, 17, 2, INK);

  const name = (details.name || "YOUR NAME").toUpperCase();
  const nameSize = fitText(ctx, name, 1060, 82, 44);
  text(ctx, name, 70, 1002, nameSize, CREAM, 900, "left", "Syne");

  const role = (details.role || "YOUR ROLE / STACK").toUpperCase();
  const roleSize = fitText(ctx, role, 1060, 32, 22, 700, "JetBrains Mono");
  trackedText(ctx, role, 73, 1057, roleSize, 2, ACID);

  ctx.fillStyle = "rgba(245,242,223,.08)";
  rr(ctx, { x: 70, y: 1100, w: 1060, h: 184 }, 20); ctx.fill();
  ctx.strokeStyle = "rgba(199,255,47,.35)";
  ctx.lineWidth = 2;
  rr(ctx, { x: 70, y: 1100, w: 1060, h: 184 }, 20); ctx.stroke();
  trackedText(ctx, "BUILDER TITLE", 100, 1145, 17, 3, ORANGE);
  const title = (details.title || "BUILDER IN MOTION").toUpperCase();
  const titleSize = fitText(ctx, title, 990, 54, 32);
  text(ctx, title, 100, 1218, titleSize, CREAM, 900, "left", "Syne");
  if (details.tagline) {
    const tagline = details.tagline.length > 82 ? `${details.tagline.slice(0, 79)}…` : details.tagline;
    const tagSize = fitText(ctx, `“${tagline}”`, 990, 22, 17, 500, "Space Grotesk");
    text(ctx, `“${tagline}”`, 100, 1260, tagSize, "rgba(245,242,223,.72)", 500);
  }

  const meta = [["LOCATION", "GOA"], ["MODE", "SHIP"], ["SIGNAL", "ON"]];
  meta.forEach(([label, value], index) => {
    const x = 70 + index * 264;
    trackedText(ctx, label, x, 1350, 13, 2, "rgba(245,242,223,.45)");
    text(ctx, value, x, 1391, 26, CREAM, 800, "left", "Syne");
  });
  pill(ctx, "#FRAMEINGOA", 892, 1336, ACID, INK);
  ctx.fillStyle = ORANGE;
  ctx.fillRect(48, 1440, 1104, 12);
  trackedText(ctx, "HACK • BUILD • SHIP", 70, 1424, 19, 4, CREAM);
}
