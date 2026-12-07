import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Faq, IndustryTiles, ProcessSteps, ServiceLinks } from "@/components/onepage/blocks";
import { PathFlow } from "@/components/onepage/client";
import { services, undash } from "@/components/onepage/data";
import { AppWindow, HeroWindow, PageHero, SectionHead } from "@/components/onepage/shell";
import { processSteps } from "@/lib/content";
import { getService, getServiceDetail, resolveIndustries } from "@/lib/detail-content";

type Params = { slug: string };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);
  if (!detail) return { title: "Service" };
  return { title: detail.title, description: undash(detail.metaDescription) };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  const detail = getServiceDetail(slug);
  if (!service || !detail) notFound();

  const relatedIndustries = resolveIndustries(detail.relatedIndustrySlugs).slice(0, 6);
  const otherServices = services.filter((s) => s.slug !== slug);
  const keep = new Set(["Google", "Meta", "TikTok"]);
  const lower = detail.title
    .split(" ")
    .map((w) => (keep.has(w) || /^[A-Z0-9]{2,}$/.test(w) ? w : w.toLowerCase()))
    .join(" ");

  return (
    <>
      <PageHero
        eyebrow={`Services · ${detail.title}`}
        eyebrowHref="/services"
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
            <SectionHead id="why-title" title={undash(detail.journeyLine)} lede={undash(detail.problem)} />
          </div>
          <div className="reveal-up">
            <AppWindow url="audit.simplufy.com">
              <div className="vis-card vis-card--flat">
                <h4>
                  What we check first <span className="pill pill--acc">Audit</span>
                </h4>
                {detail.leaks.map((l, i) => (
                  <div className="vis-row" key={l}>
                    <span className={`vis-dot${i < 2 ? " vis-dot--o" : ""}`} />
                    <span>{undash(l)}</span>
                    <em className={i < 2 ? "o" : "b"}>{i < 2 ? "Fix first" : "Check"}</em>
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
          <div className="svc-grid">
            {detail.pillars.map((p) => (
              <div className="card svc reveal-up" key={p.index}>
                <span className="svc__n">{p.index}</span>
                <h3>{undash(p.title)}</h3>
                <p>{undash(p.summary)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--paper" aria-labelledby="fit-title">
        <div className="container">
          <SectionHead
            id="fit-title"
            title={
              <>
                Where this work usually <em>starts</em>.
              </>
            }
          />
          <div className="fit">
            {detail.useCases.map((u, i) => (
              <div className="v3-card reveal-up" key={u.title}>
                <span className="pill pill--acc">Starting point {i + 1}</span>
                <h3>{undash(u.title)}</h3>
                <p>{undash(u.summary)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="process-title">
        <div className="container">
          <SectionHead
            id="process-title"
            center
            title={
              <>
                Audit, build, <em>improve</em>.
              </>
            }
            lede={undash(detail.ctaPrompt)}
          />
          <ProcessSteps steps={processSteps} />
        </div>
      </section>

      {relatedIndustries.length > 0 && (
        <section className="sec sec--paper" aria-labelledby="ind-title">
          <div className="container">
            <SectionHead
              id="ind-title"
              title={
                <>
                  Built for <em>your</em> buyer.
                </>
              }
              lede="The strongest pages speak to the exact customer you want more of."
            />
            <IndustryTiles items={relatedIndustries} compact />
          </div>
        </section>
      )}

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
          <SectionHead
            id="more-title"
            title={
              <>
                Works better with the <em>rest</em> of the system.
              </>
            }
          />
          <ServiceLinks items={otherServices} />
        </div>
      </section>
    </>
  );
}
