import type { Metadata } from "next";
import Link from "next/link";
import { CaseCards, StateTermiteCard, Faq } from "@/components/onepage/blocks";
import { caseStudies } from "@/components/onepage/data";
import { HeroWindow, PageHero, SectionHead } from "@/components/onepage/shell";
import {
  JsonLd,
  pageMeta,
  pickFaqs,
  webPageSchema,
} from "@/components/onepage/seo";

export const metadata: Metadata = pageMeta({
  title: "Client Results and Case Studies",
  description:
    "Real Simplufy results: $83,260 in pipeline for Detail Depot, 27.6x ROAS for Momentum Coaching and 31 bookings for JP Mobile Detail.",
  path: "/case-studies",
});

const headline = [
  { label: "Pipeline", value: "$83,260", who: "Detail Depot" },
  { label: "Return on ad spend", value: "27.6x", who: "Momentum Coaching" },
  { label: "Booked jobs", value: "31", who: "JP Mobile Detail" },
  { label: "Cost per lead", value: "$8.69", who: "Detail Depot" },
];

export default function ResultsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Results", href: "/case-studies" }]}
        title={
          <>
            Real results from <em>real accounts</em>.
          </>
        }
        sub="Every number on this page comes from a Simplufy client account. Measured in leads, bookings and revenue, not clicks."
        secondary={{ href: "#case-studies", label: "Read the case studies" }}
      >
        <HeroWindow url="results.simplufy.com">
          <div className="pscreen pscreen--pad">
            <div className="kpis">
              {headline.map((k) => (
                <div key={k.label}>
                  <span>{k.label}</span>
                  <b>{k.value}</b>
                  <em className="n">{k.who}</em>
                </div>
              ))}
            </div>
            <div className="rws pscreen__rows">
              {caseStudies.map((c) => (
                <Link href={c.href} key={c.slug}>
                  <i />
                  <span>
                    <b>{c.name}</b> · {c.chips.join(" · ")}
                  </span>
                  <em>Read</em>
                </Link>
              ))}
            </div>
          </div>
        </HeroWindow>
      </PageHero>

      <section
        className="sec sec--paper center"
        id="case-studies"
        aria-labelledby="cases-title"
      >
        <div className="container">
          <SectionHead
            id="cases-title"
            center
            title={
              <>
                What we did for our <em>clients</em>.
              </>
            }
            lede="Websites, ads and follow-up, measured against booked outcomes."
          />
          <CaseCards
            items={caseStudies}
            featureFirst
            extra={<StateTermiteCard />}
          />
        </div>
      </section>

      <section className="sec center" aria-labelledby="measure-title">
        <div className="container">
          <SectionHead
            id="measure-title"
            center
            title={
              <>
                We report what <em>pays</em> you.
              </>
            }
          />
          <div className="trio">
            <div className="reveal-up">
              <h3>Booked calls and jobs</h3>
              <p>
                Every lead is tracked from first click to the calendar, so you
                see what each channel actually books.
              </p>
            </div>
            <div className="reveal-up">
              <h3>Cost per booking</h3>
              <p>
                Not cost per click. We move budget toward whatever brings booked
                work at the lowest cost.
              </p>
            </div>
            <div className="reveal-up">
              <h3>Pipeline and revenue</h3>
              <p>
                Quotes, won jobs and revenue in one report you can read in five
                minutes, every month.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Faq
        paper
        title={
          <>
            Questions about <em>results</em>.
          </>
        }
        items={pickFaqs([
          "How do you decide what to fix first?",
          "What makes Simplufy different from a typical marketing agency?",
          "Can you add case studies, testimonials, videos, and project photos later?",
          "How do we get started?",
        ])}
      />
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          name: "Simplufy client results",
          description: metadata.description as string,
          href: "/case-studies",
        })}
      />
    </>
  );
}
