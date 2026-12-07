import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Mono, Instrument_Serif, Inter_Tight } from "next/font/google";
import { siteConfig } from "@/lib/content";
import { JsonLd, organizationSchema, websiteSchema } from "@/components/onepage/seo";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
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
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/simplufy-s-logo.png", type: "image/png", sizes: "100x100" },
      { url: "/brand/favicon.png", type: "image/png", sizes: "32x32" },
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
