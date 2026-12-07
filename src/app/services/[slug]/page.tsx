import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  DarkLog,
  Faq,
  IndustryTiles,
  ProcessStrip,
  ServicePills,
} from "@/components/onepage/blocks";
import { ServiceLogos } from "@/components/onepage/service-logos";
import { PathFlow } from "@/components/onepage/client";
import { services, undash } from "@/components/onepage/data";
import {
  AppWindow,
  HeroWindow,
  PageHero,
  SectionHead,
} from "@/components/onepage/shell";
import { processSteps } from "@/lib/content";
import {
  getService,
  getServiceDetail,
  resolveIndustries,
} from "@/lib/detail-content";
import { JsonLd, pageMeta, serviceSchema } from "@/components/onepage/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);
  if (!detail) return { title: "Service" };
  return pageMeta({
    title: `${detail.title} for Service Businesses`,
    description: detail.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) notFound();

  const relatedIndustries = resolveIndustries(
    detail.relatedIndustrySlugs,
  ).slice(0, 6);
  const otherServices = services.filter((s) => s.slug !== slug);
  const keep = new Set(["Google", "Meta", "TikTok"]);
  const lower = detail.title
    .split(" ")
    .map((w) => (keep.has(w) || /^[A-Z0-9]{2,}$/.test(w) ? w : w.toLowerCase()))
    .join(" ");

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Services", href: "/services" },
          { name: detail.title, href: `/services/${slug}` },
        ]}
        title={undash(detail.headline)}
        sub={undash(detail.intro)}
        secondary={{ href: "#what-we-build", label: "What we build" }}
      >
        <HeroWindow url="system.simplufy.com">
          <PathFlow
            title={`${detail.title} path`}
            steps={detail.journey.map((j) => ({ label: j }))}
            log={detail.leaks.slice(0, 4).map((l) => `Fixed: ${undash(l)}`)}
          />
        </HeroWindow>
      </PageHero>

      <section className="sec sec--paper" aria-labelledby="why-title">
        <div className="container duo">
          <div>
            <SectionHead
              id="why-title"
              title={undash(detail.journeyLine)}
              lede={undash(detail.problem)}
            />
          </div>
          <div className="reveal-up">
            <AppWindow url="audit.simplufy.com">
              <div className="vis-card vis-card--flat">
                <h4>
                  What we check first{" "}
                  <span className="pill pill--acc">Audit</span>
                </h4>
                {detail.leaks.map((l, i) => (
                  <div className="vis-row" key={l}>
                    <span className={`vis-dot${i < 2 ? " vis-dot--o" : ""}`} />
                    <span>{undash(l)}</span>
                    <em className={i < 2 ? "o" : "b"}>
                      {i < 2 ? "Fix first" : "Check"}
                    </em>
                  </div>
                ))}
              </div>
            </AppWindow>
          </div>
        </div>
      </section>

      <section className="sec" id="what-we-build" aria-labelledby="build-title">
        <div className="container">
          <SectionHead
            id="build-title"
            title={
              <>
                What you <em>get</em>.
              </>
            }
            lede={`A working ${lower} system, not a vague retainer.`}
          />
          <div className="bento">
            {detail.pillars.map((p, i) => {
              const wide = i === 0 || i === detail.pillars.length - 1;
              const copy = (
                <>
                  <span className="svc__n">{p.index}</span>
                  <h3>{undash(p.title)}</h3>
                  <p>{undash(p.summary)}</p>
                </>
              );
              if (!wide)
                return (
                  <div className="card svc reveal-up" key={p.index}>
                    {copy}
                  </div>
                );
              return (
                <div className="card card--wide svc reveal-up" key={p.index}>
                  <div className="card__copy">{copy}</div>
                  <div className="card__vis">
                    {i === 0 ? (
                      <div className="runs">
                        <span className="runs__label">Runs on</span>
                        <ServiceLogos slug={slug} size="lg" />
                      </div>
                    ) : (
                      <div className="runs">
                        <span className="runs__label">Built for</span>
                        <div className="runs__chips">
                          {relatedIndustries.map((ind) => (
                            <Link key={ind.slug} href={ind.href}>
                              {ind.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {detail.useCases.length > 0 && (
        <DarkLog
          id="fit-title"
          title={
            <>
              Where this work usually <em>starts</em>.
            </>
          }
          lede={detail.ctaPrompt}
          url="audit.simplufy.com/start"
          label="Start"
          items={detail.useCases}
        />
      )}

      <section className="sec sec--paper" aria-labelledby="process-title">
        <div className="container">
          <ProcessStrip
            steps={processSteps}
            title={
              <span id="process-title">
                Audit, build, <em>improve</em>.
              </span>
            }
            lede="Find the leak before spending more money. Then build the fix and keep improving from booked numbers."
          />
        </div>
      </section>

      <Faq
        title={
          <>
            Before you hire for <em>{lower}</em>.
          </>
        }
        items={detail.faqs}
      />

      <section className="sec sec--paper" aria-labelledby="more-title">
        <div className="container">
          <div className="strip-head">
            <h2 className="h3x reveal" id="more-title">
              Works better with the <em>rest</em> of the system
            </h2>
            <Link className="more-link__a reveal" href="/services">
              All services{" "}
              <ArrowRight width={14} height={14} aria-hidden="true" />
            </Link>
          </div>
          <ServicePills items={otherServices} />
          {relatedIndustries.length > 0 && (
            <>
              <div className="strip-head strip-head--sub">
                <h3 className="h3x h3x--sm reveal">
                  Built for <em>your</em> buyer
                </h3>
                <Link className="more-link__a reveal" href="/industries">
                  All industries{" "}
                  <ArrowRight width={14} height={14} aria-hidden="true" />
                </Link>
              </div>
              <IndustryTiles items={relatedIndustries} strip />
            </>
          )}
        </div>
      </section>
      <JsonLd
        data={serviceSchema({
          name: detail.title,
          description: detail.metaDescription,
          href: `/services/${slug}`,
        })}
      />
    </>
  );
}
