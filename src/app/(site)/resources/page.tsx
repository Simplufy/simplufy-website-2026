import type { Metadata } from "next";
import Link from "next/link";
import { resources } from "@/lib/content";
import { Faq } from "@/components/onepage/blocks";
import {
  breadcrumbSchema,
  JsonLd,
  pageMeta,
  pickFaqs,
  webPageSchema,
} from "@/components/onepage/seo";

export const metadata: Metadata = pageMeta({
  title: "Marketing Resources for Service Businesses",
  description:
    "Guides on SEO, AEO and GEO, follow-up systems and paid ads for service businesses, from Simplufy.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="container-page pt-8 text-sm text-muted-foreground"
      >
        <ol className="flex gap-2">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            Resources
          </li>
        </ol>
      </nav>
      <JsonLd
        data={breadcrumbSchema([{ name: "Resources", href: "/resources" }])}
      />
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          name: "Marketing Resources for Service Businesses",
          description: metadata.description as string,
          href: "/resources",
        })}
      />
      <section className="section-pad">
        <div className="container-page">
          <p className="mono-label mb-3">Resources</p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight">
            Resources for service operators
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Full article templates ship next. Featured topics from the live
            Simplufy resource hub:
          </p>
          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {resources.map((r) => (
              <article key={r.title} className="card-surface p-6">
                <p className="mono-label">Article</p>
                <h2 className="mt-3 text-lg font-semibold tracking-tight">
                  {r.title}
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  {r.summary}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            Want a system review instead of another article?{" "}
            <Link
              href="/contact#audit"
              className="font-medium text-brand hover:underline"
            >
              Request a free audit
            </Link>
            .
          </p>
        </div>
      </section>
      <div className="op">
        <Faq
          title={
            <>
              Common <em>questions</em>.
            </>
          }
          items={pickFaqs([
            "What is the difference between SEO, AEO, and GEO?",
            "How is the website optimized for on-page SEO?",
            "Can you help with local SEO and map visibility?",
          ])}
        />
      </div>
    </>
  );
}
