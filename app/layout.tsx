import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "GOPHORA — Ejecuta proyectos reales con IA y cobra en 72h",
    template: "%s · GOPHORA",
  },
  description: site.tagline,
  keywords: [
    "GOPHORA",
    "IA",
    "proyectos en vivo",
    "freelance",
    "ganar dinero con IA",
    "marketplace",
  ],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.url,
    siteName: "GOPHORA",
    title: "GOPHORA — Ejecuta proyectos reales con IA",
    description: site.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: "GOPHORA",
    description: site.tagline,
  },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
