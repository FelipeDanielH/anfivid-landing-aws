import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Anfivid — Tu próxima web empieza con una conversación",
  description:
    "Crea, transforma y publica un sitio profesional hablando con una IA. Anfivid llegará muy pronto.",
  applicationName: "Anfivid",
  alternates: { canonical: "/" },
  keywords: [
    "creador de sitios web",
    "inteligencia artificial",
    "editor web",
    "sitios sin código",
    "Anfivid",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: "Anfivid",
    title: "Anfivid — Crea tu web conversando",
    description:
      "Describe tu idea, revisa cada versión y publica cuando estés listo. Próximamente.",
    images: [
      {
        url: "/og.png",
        width: 1731,
        height: 909,
        alt: "Anfivid — Tu próxima web empieza con una conversación. Próximamente.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anfivid — Crea tu web conversando",
    description:
      "Describe tu idea, revisa cada versión y publica cuando estés listo. Próximamente.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
