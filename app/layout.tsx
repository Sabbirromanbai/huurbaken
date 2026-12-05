import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = "https://huurbaken-eta.vercel.app";
const title = "Huurbaken — Wij kopen uw huurwoning direct";
const description =
  "Huurbaken koopt huurwoningen en appartementencomplexen rechtstreeks van eigenaren. Binnen 48 uur een vrijblijvend bod, geen makelaarskosten, huurders mogen blijven.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "huurwoning verkopen",
    "woning verkopen aan opkoper",
    "appartementencomplex verkopen",
    "verhuurd pand verkopen",
    "Huurbaken",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: siteUrl,
    siteName: "Huurbaken",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${inter.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
