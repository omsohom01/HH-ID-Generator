import type { Metadata, Viewport } from "next";
import { Imbue, Victor_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const headingFont = Imbue({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const monoFont = Victor_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frame Yourself In Goa — HH Goa 2026",
  description: "Create your HH Goa 2026 PFP frame or Builder ID. No login. Your photo never leaves your device.",
  applicationName: "HH Goa 2026 Frame Generator",
  openGraph: {
    title: "Frame Yourself In Goa — HH Goa 2026",
    description: "Upload your photo. Get your HH Goa builder identity. Share it with the world.",
    type: "website",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#03170e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${monoFont.variable}`}>
      <body className="font-mono bg-hh-dark text-hh-cream antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}

