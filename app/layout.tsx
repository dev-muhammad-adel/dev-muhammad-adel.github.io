import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://dev-muhammad-adel.github.io"),
  title: `${profile.name} · ${profile.role}`,
  description: `${profile.name}, ${profile.role} in ${profile.location}. ${profile.stack}.`,
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: `Selected work: e-commerce, healthcare, AI marketing and open-source projects built with ${profile.stack}.`,
    type: "website",
    url: "/",
    images: [{ url: "/og-particles.jpg", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-particles.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#00463c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body>{children}</body>
    </html>
  );
}
