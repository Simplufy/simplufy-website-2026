import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseCards, Faq } from "@/components/onepage/blocks";
import { articleSchema, JsonLd, pageMeta } from "@/components/onepage/seo";
import { processSteps } from "@/lib/content";
import { caseStudies, undash } from "@/components/onepage/data";
import {
  Arrow,
  Book,
  HeroWindow,
  PageHero,
  SectionHead,
  splitMetric,
} from "@/components/onepage/shell";
import { getCaseStudy, getCaseStudyDetail } from "@/lib/detail-content";

type Params = { slug: string };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = getCaseStudyDetail(slug);
  if (!detail) return { title: "Case study" };
  return pageMeta({
    title: detail.title,
    description: detail.metaDescription,
    path: `/case-studies/${slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  const detail = getCaseStudyDetail(slug);
  if (!cs || !detail) notFound();

  const others = caseStudies.filter((c) => c.slug !== slug);
  const kpis = detail.highlights.map(splitMetric);
  const faqItems = [
    {
      question: `What did Simplufy do for ${cs.name}?`,
      answer: detail.narrative.join(" "),
    },
    {
      question: `What results did ${cs.name} get?`,
      answer: `Published results: ${detail.highlights.join(", ")}. ${cs.summary}`,
    },
    {
      question: `What was included in the ${cs.name} system?`,
      answer: `${detail.stack.join(", ")}.`,
    },
    {
      question: "Can Simplufy do the same for my business?",
      answer: `Every engagement starts with a free 30-minute audit. ${processSteps[0].summary} Then we build the fix and keep improving from booked numbers.`,
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Results", href: "/case-studies" },
          { name: cs.name, href: `/case-studies/${slug}` },
        ]}
        title={undash(detail.title)}
        sub={undash(cs.summary)}
        chips={[detail.industry, detail.location].filter((c): c is string =>
          Boolean(c),
        )}
        secondary={{ href: "/case-studies", label: "All results" }}
      >
        <HeroWindow url="results.simplufy.com">
          <div className="pscreen pscreen--pad">
            <div className="pscreen__title">
              <div className="mc__title">
                {cs.name} <span className="pill pill--ok">Published</span>
              </div>
              <span className="pscreen__sub">
                {detail.industry}
                {detail.location ? ` · ${detail.location}` : ""}
              </span>
            </div>
            <div
              className="kpis"
              style={{
                gridTemplateColumns: `repeat(${kpis.length}, minmax(0, 1fr))`,
              }}
            >
              {kpis.map((k) => (
                <div key={k.v + k.l}>
                  <span>{k.l}</span>
                  <b>{k.v}</b>
                </div>
              ))}
            </div>
            <div className="rws pscreen__rows">
              {detail.stack.map((s) => (
                <div key={s}>
                  <i />
                  <span>{s}</span>
                  <em>Live</em>
                </div>
              ))}
            </div>
          </div>
        </HeroWindow>
      </PageHero>

      <section className="sec sec--paper" aria-labelledby="story-title">
        <div className="container duo">
          <div>
            <SectionHead
              id="story-title"
              title={
                <>
                  What we <em>did</em>.
                </>
              }
            />
            <div className="story reveal">
              {detail.narrative.map((p) => (
                <p key={p.slice(0, 24)}>{undash(p)}</p>
              ))}
            </div>
          </div>
          <div className="vis-card reveal-up">
            <h4>
              What we ran <span className="pill pill--acc">Stack</span>
            </h4>
            {detail.stack.map((s) => (
              <div className="vis-row" key={s}>
                <span className="vis-dot vis-dot--g" />
                <span>{s}</span>
                <em>Live</em>
              </div>
            ))}
            <div className="vis-card__foot">
              <span>Want the same for your business?</span>
              <Book className="btn btn--ink btn--block">
                Book a free audit <Arrow />
              </Book>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="sec center" aria-labelledby="more-title">
          <div className="container">
            <SectionHead
              id="more-title"
              center
              title={
                <>
                  More <em>results</em>.
                </>
              }
            />
            <CaseCards items={others} />
          </div>
        </section>
      )}

      <Faq
        paper
        title={
          <>
            About this <em>case study</em>.
          </>
        }
        items={faqItems}
      />
      <JsonLd
        data={articleSchema({
          headline: detail.title,
          description: detail.metaDescription,
          href: `/case-studies/${slug}`,
        })}
      />
    </>
  );
}
