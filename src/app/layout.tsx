import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "ALURELAB — Ecommerce, Made Limitless",
  description: "Platform ecommerce all-in-one untuk membangun, mengelola, dan menumbuhkan toko online Anda.",
  keywords: ["ecommerce", "toko online", "UMKM", "SaaS Indonesia", "online store"],
  openGraph: { title: "ALURELAB", description: "Build your online store. Grow without limits.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
