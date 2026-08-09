import type { Metadata, Viewport } from "next";
import "./globals.css";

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

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#070806" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
