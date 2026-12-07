import type { Metadata } from "next";
import { faqs as siteFaqs, siteConfig } from "@/lib/content";
import { undash } from "./data";

/** Structured data, breadcrumbs, FAQ helpers and per-page metadata shared by every page. */

export const SITE = siteConfig.url;
const abs = (href: string) => (href.startsWith("http") ? href : SITE + (href === "/" ? "" : href));
const ORG_ID = `${SITE}/#organization`;

export type Crumb = { name: string; href: string };
export type FaqItem = { question: string; answer: string };

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw JSON; escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: siteConfig.name,
  url: SITE,
  logo: `${SITE}/brand/simplufy-s-logo.png`,
  image: `${SITE}/brand/simplufy-social-share.png`,
  description: undash(siteConfig.description),
  slogan: siteConfig.tagline,
  address: {
    "@type": "PostalAddress",
    addressLocality: "St. Petersburg",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: { "@type": "Country", name: "United States" },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: siteConfig.name,
  publisher: { "@id": ORG_ID },
};

/** Home is always the first crumb; pass the rest, ending with the current page. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.href) })),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: undash(f.question),
      acceptedAnswer: { "@type": "Answer", text: undash(f.answer) },
    })),
  };
}

export function serviceSchema({ name, description, href, audience }: { name: string; description: string; href: string; audience?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description: undash(description),
    url: abs(href),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    ...(audience ? { audience: { "@type": "BusinessAudience", name: audience } } : {}),
  };
}

export function articleSchema({ headline, description, href }: { headline: string; description: string; href: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: undash(headline),
    description: undash(description),
    url: abs(href),
    mainEntityOfPage: abs(href),
    image: `${SITE}/brand/simplufy-social-share.png`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema({ type = "WebPage", name, description, href }: { type?: string; name: string; description: string; href: string }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: undash(name),
    description: undash(description),
    url: abs(href),
    isPartOf: { "@id": `${SITE}/#website` },
    about: { "@id": ORG_ID },
  };
}

/** Pick general FAQs by question, in the order given. Throws at build time if one is renamed. */
export function pickFaqs(questions: string[]): FaqItem[] {
  return questions.map((q) => {
    const f = siteFaqs.find((x) => x.question === q);
    if (!f) throw new Error(`FAQ not found: ${q}`);
    return { question: f.question, answer: f.answer };
  });
}

/** Shorten at a word boundary, adding an ellipsis, so descriptions fit search snippets. */
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

/** Title, description, canonical URL and social cards for one page. */
export function pageMeta({ title, description, path, absoluteTitle }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const d = clip(undash(description), 160);
  const t = undash(title);
  // Search results show about 60 characters: drop the "| Simplufy" suffix when it would push past that.
  absoluteTitle = absoluteTitle || `${t} | Simplufy`.length > 60;
  return {
    title: absoluteTitle ? { absolute: t } : t,
    description: d,
    alternates: { canonical: path },
    openGraph: { title: absoluteTitle ? t : `${t} | Simplufy`, description: d, url: path, siteName: "Simplufy", type: "website" },
    twitter: { card: "summary_large_image", title: absoluteTitle ? t : `${t} | Simplufy`, description: d },
  };
}
