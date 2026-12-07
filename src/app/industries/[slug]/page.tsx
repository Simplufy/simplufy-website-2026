import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CaseCards, IndustryTiles, ProcessSteps, ServiceLinks } from "@/components/onepage/blocks";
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

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const detail = getIndustryDetail(slug);
  if (!detail) return { title: "Industry" };
  return { title: detail.title, description: undash(detail.metaDescription) };
}

/** "Marketing for Roofing Companies" -> Marketing for <em>roofing companies</em>. */
const Headline = ({ text }: { text: string }) => {
  const prefix = "Marketing for ";
  if (!text.startsWith(prefix)) return <>{undash(text)}</>;
  const tail = text
    .slice(prefix.length)
    .split(" ")
    .map((w) => (/^[A-Z0-9]{2,}$/.test(w) || /\d/.test(w) ? w : w.toLowerCase()))
    .join(" ");
  return (
    <>
      Marketing for <em>{undash(tail)}</em>.
    </>
  );
};

const clean = (t: string) => undash(t).replace(/^→\s*/, "");

export default async function IndustryDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  const detail = getIndustryDetail(slug);
  if (!industry || !detail) notFound();

  const relatedServices = resolveServices(detail.relatedServiceSlugs);
  const relatedCases = resolveCaseStudies(detail.relatedCaseSlugs);
  const otherIndustries = industries.filter((i) => i.slug !== slug).slice(0, 6);
  const name = industry.name.toLowerCase();

  return (
    <>
      <PageHero
        eyebrow={`Industries · ${industry.name}`}
        eyebrowHref="/industries"
        title={<Headline text={detail.headline} />}
        sub={undash(detail.intro)}
        chips={detail.focusChips}
        secondary={{ href: "#the-system", label: "See the system" }}
      >
        <HeroWindow url={`${slug.split("-")[0]}.simplufy.com`}>
          <PathFlow
            title={`${industry.name} lead path`}
            steps={detail.theater.steps.map((s) => ({ label: clean(s.label), detail: clean(s.detail) }))}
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

      <section className="sec" id="the-system" aria-labelledby="path-title">
        <div className="container duo duo--photo">
          <figure className="photo reveal-up">
            {industry.image && <img src={industry.image} alt="" />}
            <figcaption>
              <span className="pill pill--ok">Focus</span>
              {undash(detail.focusLabel)}
            </figcaption>
          </figure>
          <div>
            <SectionHead
              id="path-title"
              title={
                <>
                  From first look to <em>booked</em>.
                </>
              }
              lede="The path your buyer takes, and what we build at every step."
            />
            <ol className="jpath">
              {detail.journey.map((j, i) => (
                <li className="vis-row reveal-up" key={j}>
                  <span className="jpath__n">{String(i + 1).padStart(2, "0")}</span>
                  <span>{undash(j)}</span>
                  <em className={i === detail.journey.length - 1 ? "" : "b"}>{i === detail.journey.length - 1 ? "Booked" : "We build"}</em>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec sec--paper" aria-labelledby="help-title">
        <div className="container">
          <SectionHead
            id="help-title"
            title={
              <>
                What we do for <em>{name}</em>.
              </>
            }
          />
          <div className="svc-grid svc-grid--3">
            {detail.helpItems.map((h, i) => {
              const inner = (
                <>
                  <span className="svc__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{undash(h.title)}</h3>
                  <p>{undash(h.summary)}</p>
                  {h.serviceSlug && (
                    <span className="card__more">
                      See the service <ArrowRight width={14} height={14} aria-hidden="true" />
                    </span>
                  )}
                </>
              );
              return h.serviceSlug ? (
                <Link className="card svc reveal-up" href={`/services/${h.serviceSlug}`} key={h.title}>
                  {inner}
                </Link>
              ) : (
                <div className="card svc reveal-up" key={h.title}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="proof-title">
        <div className="container">
          {relatedCases.length > 0 ? (
            <>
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
            </>
          ) : (
            <>
              <SectionHead
                id="proof-title"
                title={
                  <>
                    What this looks like <em>day to day</em>.
                  </>
                }
              />
              <div className="svc-grid svc-grid--3">
                {detail.scenarios.map((s, i) => (
                  <div className="v3-card reveal-up" key={s.title}>
                    <span className="pill pill--acc">Scenario {i + 1}</span>
                    <h3 style={{ marginTop: 14 }}>{undash(s.title)}</h3>
                    <p>{undash(s.summary)}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="sec sec--paper" aria-labelledby="process-title">
        <div className="container">
          <SectionHead
            id="process-title"
            center
            title={
              <>
                Audit, build, <em>improve</em>.
              </>
            }
            lede={`Find the leak for ${name} before you spend more money.`}
          />
          <ProcessSteps steps={detail.process} />
        </div>
      </section>

      <section className="sec" aria-labelledby="svc-title">
        <div className="container">
          <SectionHead
            id="svc-title"
            title={
              <>
                The services that <em>matter</em> here.
              </>
            }
          />
          <ServiceLinks items={relatedServices} />
        </div>
      </section>

      <section className="sec sec--paper" aria-labelledby="other-title">
        <div className="container">
          <SectionHead
            id="other-title"
            title={
              <>
                Other markets we <em>build for</em>.
              </>
            }
          />
          <IndustryTiles items={otherIndustries} compact />
        </div>
      </section>
    </>
  );
}
