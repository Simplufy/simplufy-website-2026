import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IndustryTiles, ProcessSteps, Faq } from "@/components/onepage/blocks";
import { industries, services, undash } from "@/components/onepage/data";
import { ServiceLogos } from "@/components/onepage/service-logos";
import { HeroWindow, PageHero, SectionHead } from "@/components/onepage/shell";
import { processSteps } from "@/lib/content";
import { getServiceDetail } from "@/lib/detail-content";
import {
  JsonLd,
  pageMeta,
  pickFaqs,
  webPageSchema,
} from "@/components/onepage/seo";

export const metadata: Metadata = pageMeta({
  title: "Marketing Services for Service Businesses",
  description:
    "Web development, CRM, Google Ads, Meta Ads, Local Services Ads, TikTok, SEO, AEO, GEO and AI implementation from Simplufy, built as one system.",
  path: "/services",
});

/** Where each service sits on the path from search to booked call. */
const lanes = [
  {
    title: "Get found",
    chip: "Bringing leads",
    tone: "",
    slugs: [
      "google-ppc-management",
      "google-local-service-ads",
      "meta-advertising",
      "seo-aeo-geo",
    ],
  },
  {
    title: "Get chosen",
    chip: "Converting",
    tone: "",
    slugs: ["web-development", "tiktok-ad-management"],
  },
  {
    title: "Get booked",
    chip: "Booked",
    tone: "g",
    slugs: ["crm-solutions", "ai-implementation-agent-orchestration"],
  },
];

const byslug = (slug: string) => services.find((s) => s.slug === slug)!;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        title={
          <>
            Eight services. <em>One system</em>.
          </>
        }
        sub="Ads bring the lead, the website wins the trust, the CRM books the job. We run all three, so nothing leaks between vendors."
        secondary={{ href: "#all-services", label: "See every service" }}
      >
        <HeroWindow url="system.simplufy.com">
          <div className="pscreen">
            <div className="sysmap">
              {lanes.map((lane, li) => (
                <div className="board__col" key={lane.title}>
                  <h5>
                    {lane.title} <span>{lane.slugs.length}</span>
                  </h5>
                  {lane.slugs.map((slug, i) => (
                    <Link
                      href={byslug(slug).href}
                      className="lead sysmap__lead"
                      key={slug}
                      style={{
                        animationDelay: `${0.5 + li * 0.25 + i * 0.1}s`,
                      }}
                    >
                      <b>{byslug(slug).name}</b>
                      <small>
                        {lane.title === "Get found"
                          ? "Search and social demand"
                          : lane.title === "Get chosen"
                            ? "Pages and creative that sell"
                            : "Instant replies and booking"}
                      </small>
                      <em className={lane.tone}>{lane.chip}</em>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </HeroWindow>
      </PageHero>

      <section
        className="sec sec--paper"
        id="all-services"
        aria-labelledby="all-title"
      >
        <div className="container">
          <SectionHead
            id="all-title"
            title={
              <>
                Pick one. Or let us run <em>the whole path</em>.
              </>
            }
            lede="Each service stands on its own, and each one works better when the others are wired in. Here is what we fix first in every one."
          />
          <div className="svc-grid">
            {services.map((s, i) => {
              const d = getServiceDetail(s.slug);
              return (
                <Link href={s.href} className="card svc reveal-up" key={s.slug}>
                  <span className="svc__top">
                    <ServiceLogos slug={s.slug} />
                    <span className="svc__n">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3>{s.name}</h3>
                  <p>{undash(s.summary)}</p>
                  {d && (
                    <div className="rws card__vis">
                      {d.leaks.slice(0, 2).map((l) => (
                        <div key={l}>
                          <i className="w" />
                          <span>{undash(l)}</span>
                          <em className="w">We fix</em>
                        </div>
                      ))}
                    </div>
                  )}
                  <span className="card__more">
                    See the service{" "}
                    <ArrowRight width={14} height={14} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="how-title">
        <div className="container">
          <SectionHead
            id="how-title"
            center
            title={
              <>
                Every engagement runs the <em>same way</em>.
              </>
            }
            lede="We find the leak before you spend more money, build the fix, then keep improving from real booked numbers."
          />
          <ProcessSteps steps={processSteps} />
        </div>
      </section>

      <section className="sec sec--paper" aria-labelledby="ind-title">
        <div className="container">
          <SectionHead
            id="ind-title"
            title={
              <>
                Tuned to <em>your</em> industry.
              </>
            }
            lede="Same system, different buyer. Pick your market to see how it plays out."
          />
          <IndustryTiles items={industries.slice(0, 6)} compact />
          <p className="more-link reveal">
            <Link href="/industries">
              All 12 industries{" "}
              <ArrowRight width={14} height={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <Faq
        paper
        title={
          <>
            Questions about our <em>services</em>.
          </>
        }
        items={pickFaqs([
          "What does Simplufy actually build?",
          "Do you offer paid advertising management?",
          "What is the difference between SEO, AEO, and GEO?",
          "Can you build pages for specific services and industries?",
          "What kind of AI implementation does Simplufy provide?",
          "How do we get started?",
        ])}
      />
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          name: "Simplufy services",
          description: metadata.description as string,
          href: "/services",
        })}
      />
    </>
  );
}
