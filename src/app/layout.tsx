import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/content";
import { JsonLd, organizationSchema, websiteSchema } from "@/components/onepage/seo";
import "./globals.css";

/*
 * Fonts are self-hosted (src/app/fonts, Latin subset, from Fontsource under the SIL Open Font
 * License, see fonts/licenses) so builds never depend on downloading from Google Fonts.
 */
const interTight = localFont({
  variable: "--font-inter-tight",
  display: "swap",
  src: [
    { path: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/inter-tight-latin-wght-italic.woff2", weight: "300 700", style: "italic" },
  ],
});

const geist = localFont({
  variable: "--font-geist",
  display: "swap",
  src: [{ path: "./fonts/geist-latin-wght-normal.woff2", weight: "400 600", style: "normal" }],
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  display: "swap",
  src: [{ path: "./fonts/geist-mono-latin-wght-normal.woff2", weight: "400 500", style: "normal" }],
});

const instrumentSerif = localFont({
  variable: "--font-instrument-serif",
  display: "swap",
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
});

const ibmPlexMono = localFont({
  variable: "--font-ibm-plex-mono",
  display: "swap",
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "Digital Marketing Agency for Service Businesses | Simplufy",
    template: "%s | Simplufy",
  },
  description:
    "Websites, paid ads, CRM automation, SEO and AI for contractors, auto shops, med spas, education brands and B2B service companies.",
  metadataBase: new URL("https://simplufy.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Simplufy: Get found. Get booked.",
    description: siteConfig.description,
    siteName: "Simplufy",
    type: "website",
    url: "/",
    images: [{ url: "/brand/simplufy-social-share.png", alt: "Simplufy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simplufy: Get found. Get booked.",
    description: siteConfig.description,
    images: ["/brand/simplufy-social-share.png"],
  },
  icons: {
    // All generated from public/brand/simplufy-s-mark.png. Keep src/app free of favicon.ico:
    // Next.js would serve that file at /favicon.ico instead of this one.
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/brand/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/brand/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${ibmPlexMono.variable} ${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <JsonLd data={[organizationSchema, websiteSchema]} />
        {children}
      </body>
    </html>
  );
}
