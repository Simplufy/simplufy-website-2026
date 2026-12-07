import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  CaseCards,
  DarkLog,
  Faq,
  IndustryTiles,
  ProcessStrip,
  ServicePills,
} from "@/components/onepage/blocks";
import { JsonLd, pageMeta, serviceSchema } from "@/components/onepage/seo";
import { ServiceLogos } from "@/components/onepage/service-logos";
import { PathFlow } from "@/components/onepage/client";
import { industries, undash } from "@/components/onepage/data";
import { HeroWindow, PageHero, SectionHead } from "@/components/onepage/shell";
import {
  getIndustry,
  getIndustryDetail,
  resolveCaseStudies,
  resolveServices,
} from "@/lib/detail-content";

type Params = { slug: string };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getIndustryDetail(slug);
  if (!detail) return { title: "Industry" };
  return pageMeta({
    title: detail.title,
    description: detail.metaDescription,
    path: `/industries/${slug}`,
  });
}

/** "Marketing for Roofing Companies" -> Marketing for <em>roofing companies</em>. */
const Headline = ({ text }: { text: string }) => {
  const prefix = "Marketing for ";
  if (!text.startsWith(prefix)) return <>{undash(text)}</>;
  const tail = text
    .slice(prefix.length)
    .split(" ")
    .map((w) =>
      /^[A-Z0-9]{2,}$/.test(w) || /\d/.test(w) ? w : w.toLowerCase(),
    )
    .join(" ");
  return (
    <>
      Marketing for <em>{undash(tail)}</em>.
    </>
  );
};

const clean = (t: string) => undash(t).replace(/^→\s*/, "");

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  const detail = getIndustryDetail(slug);
  if (!industry || !detail) notFound();

  const relatedServices = resolveServices(detail.relatedServiceSlugs);
  const relatedCases = resolveCaseStudies(detail.relatedCaseSlugs);
  const otherIndustries = industries.filter((i) => i.slug !== slug);
  const name = industry.name.toLowerCase();
  const faqItems = [
    {
      question: `What does Simplufy do for ${name}?`,
      answer: detail.helpItems.map((h) => `${h.title}: ${h.summary}`).join(" "),
    },
    {
      question: `Where do ${name} usually lose leads?`,
      answer: detail.problem,
    },
    ...(relatedServices.length
      ? [
          {
            question: `Which services matter most for ${name}?`,
            answer: `Usually ${relatedServices.map((x) => x.name).join(", ")}, built as one system so the page, the ad and the follow-up hand off to each other.`,
          },
        ]
      : []),
    ...(relatedCases.length
      ? [
          {
            question: `Do you have results in this market?`,
            answer: relatedCases
              .map(
                (c) => `${c.name}: ${c.metric} ${c.metricLabel}. ${c.summary}`,
              )
              .join(" "),
          },
        ]
      : []),
    {
      question: `How does working with Simplufy start?`,
      answer: detail.process.map((p) => `${p.title}: ${p.summary}`).join(" "),
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Industries", href: "/industries" },
          { name: industry.name, href: `/industries/${slug}` },
        ]}
        title={<Headline text={detail.headline} />}
        sub={undash(detail.intro)}
        chips={detail.focusChips}
        secondary={{ href: "#the-system", label: "See the system" }}
      >
        <HeroWindow url={`${slug.split("-")[0]}.simplufy.com`}>
          <PathFlow
            title={`${industry.name} lead path`}
            steps={detail.theater.steps.map((s) => ({
              label: clean(s.label),
              detail: clean(s.detail),
            }))}
            log={detail.theater.logLines.map(clean)}
          />
        </HeroWindow>
      </PageHero>

      <section className="sec sec--paper" aria-labelledby="leak-title">
        <div className="container">
          <SectionHead
            id="leak-title"
            title={
              <>
                Where {name} leads <em>leak</em>.
              </>
            }
            lede={undash(detail.problem)}
          />
          <div className="ws">
            <div className="vis-card reveal-up">
              <h4>
                Without a system <span className="pill pill--you">Leaking</span>
              </h4>
              {detail.without.map((w) => (
                <div className="vis-row" key={w}>
                  <span className="vis-dot vis-dot--o" />
                  <span>{undash(w)}</span>
                  <em className="o">Leak</em>
                </div>
              ))}
            </div>
            <div className="vis-card vis-card--good reveal-up">
              <h4>
                With Simplufy <span className="pill pill--ok">Fixed</span>
              </h4>
              {detail.withSystem.map((w) => (
                <div className="vis-row" key={w}>
                  <span className="vis-dot vis-dot--g" />
                  <span>{undash(w)}</span>
                  <em>Live</em>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="the-system" aria-labelledby="help-title">
        <div className="container">
          <SectionHead
            id="help-title"
            title={
              <>
                What we do for <em>{name}</em>.
              </>
            }
            lede="The pages, campaigns and follow-up we build, and the services behind them."
          />
          <div className="bento ibento">
            <figure className="card ibento__photo reveal-up">
              {industry.image && (
                <img src={industry.image} alt="" loading="lazy" />
              )}
              <figcaption>
                <span className="pill pill--ok">Focus</span>
                {undash(detail.focusLabel)}
              </figcaption>
            </figure>
            {detail.helpItems.map((h, i) => {
              const inner = (
                <>
                  <span className="svc__top">
                    {h.serviceSlug ? (
                      <ServiceLogos slug={h.serviceSlug} max={3} />
                    ) : (
                      <span />
                    )}
                    <span className="svc__n">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <h3>{undash(h.title)}</h3>
                  <p>{undash(h.summary)}</p>
                  {h.serviceSlug && (
                    <span className="card__more">
                      See the service{" "}
                      <ArrowRight width={14} height={14} aria-hidden="true" />
                    </span>
                  )}
                </>
              );
              return h.serviceSlug ? (
                <Link
                  className="card svc reveal-up"
                  href={`/services/${h.serviceSlug}`}
                  key={h.title}
                >
                  {inner}
                </Link>
              ) : (
                <div className="card svc reveal-up" key={h.title}>
                  {inner}
                </div>
              );
            })}
            {relatedServices.length > 0 && (
              <div className="card ibento__runs reveal-up">
                <h3>What it runs on</h3>
                <p>The services behind the {name} system.</p>
                <ServicePills items={relatedServices} />
              </div>
            )}
          </div>
        </div>
      </section>

      {relatedCases.length > 0 && (
        <section className="sec sec--paper" aria-labelledby="proof-title">
          <div className="container">
            <SectionHead
              id="proof-title"
              title={
                <>
                  Results from <em>real</em> accounts.
                </>
              }
              lede="Published numbers from Simplufy clients. No invented testimonials."
            />
            <CaseCards items={relatedCases} />
          </div>
        </section>
      )}

      {detail.scenarios.length > 0 && (
        <DarkLog
          id="day-title"
          title={
            <>
              What this looks like <em>day to day</em>.
            </>
          }
          lede={`How the system handles the moments that decide whether ${name} leads book or go cold.`}
          url={`${slug.split("-")[0]}.simplufy.com/activity`}
          label="Scenario"
          items={detail.scenarios}
        />
      )}

      <section className="sec sec--paper" aria-labelledby="process-title">
        <div className="container">
          <ProcessStrip
            steps={detail.process}
            title={
              <span id="process-title">
                Audit, build, <em>improve</em>.
              </span>
            }
            lede={`Find the leak for ${name} before you spend more money.`}
          />
        </div>
      </section>

      <Faq
        title={
          <>
            {industry.name}: your <em>questions</em>.
          </>
        }
        items={faqItems}
      />

      <section
        className="sec sec--tight sec--paper"
        aria-labelledby="other-title"
      >
        <div className="container">
          <div className="strip-head">
            <h2 className="h3x reveal" id="other-title">
              Other markets we <em>build for</em>
            </h2>
            <Link className="more-link__a reveal" href="/industries">
              All industries{" "}
              <ArrowRight width={14} height={14} aria-hidden="true" />
            </Link>
          </div>
          <IndustryTiles items={otherIndustries} strip />
        </div>
      </section>
      <JsonLd
        data={serviceSchema({
          name: detail.title,
          description: detail.metaDescription,
          href: `/industries/${slug}`,
          audience: industry.name,
        })}
      />
    </>
  );
}
