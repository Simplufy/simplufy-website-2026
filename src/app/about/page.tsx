import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IndustryTiles, ProcessSteps, Faq } from "@/components/onepage/blocks";
import { industries, services, undash } from "@/components/onepage/data";
import { HeroWindow, PageHero, SectionHead } from "@/components/onepage/shell";
import { processSteps, siteConfig, systemPillars } from "@/lib/content";
import {
  JsonLd,
  pageMeta,
  pickFaqs,
  webPageSchema,
} from "@/components/onepage/seo";

export const metadata: Metadata = pageMeta({
  title: "About Simplufy, a St. Petersburg Marketing Agency",
  description:
    "Simplufy is a marketing and growth-systems agency in St. Petersburg, Florida, building websites, ads, CRM automation, SEO and AI for service businesses.",
  path: "/about",
});

const results = [
  { label: "Pipeline", value: "$83,260", who: "Detail Depot" },
  { label: "Return on ad spend", value: "27.6x", who: "Momentum Coaching" },
  { label: "Booked jobs", value: "31", who: "JP Mobile Detail" },
];

const beliefs = [
  {
    title: "Booked work is the scoreboard",
    body: "We measure calls, estimates, consults and enrollments. Clicks and impressions only matter if they lead there.",
  },
  {
    title: "One system, not loose parts",
    body: "The page, the ad, the reply and the CRM are built to hand off to each other, so leads stop slipping through the gaps.",
  },
  {
    title: "Fix the leak before you spend more",
    body: "Every engagement starts with an audit. More budget into a leaking path only buys more leaks.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        title={
          <>
            One team for the whole path to <em>booked</em>.
          </>
        }
        sub={`Simplufy is a marketing and growth-systems agency in ${siteConfig.location}. We build the website, run the ads and wire up the follow-up for service businesses across the U.S.`}
        secondary={{ href: "/case-studies", label: "See our results" }}
      >
        <HeroWindow url="simplufy.com/about">
          <div className="pscreen pscreen--pad">
            <div className="kpis kpis--3">
              {results.map((k) => (
                <div key={k.label}>
                  <span>{k.label}</span>
                  <b>{k.value}</b>
                  <em className="n">{k.who}</em>
                </div>
              ))}
            </div>
            <div className="rws pscreen__rows">
              <div>
                <i />
                <span>
                  <b>Based in</b> · {siteConfig.location}
                </span>
                <em>HQ</em>
              </div>
              <div>
                <i />
                <span>
                  <b>Serving</b> · Service businesses across the U.S.
                </span>
                <em>Remote</em>
              </div>
              <div>
                <i />
                <span>
                  <b>Building</b> · {services.length} services across{" "}
                  {industries.length} industries
                </span>
                <em>Live</em>
              </div>
            </div>
          </div>
        </HeroWindow>
      </PageHero>

      <section className="sec sec--paper" aria-labelledby="believe-title">
        <div className="container">
          <SectionHead
            id="believe-title"
            title={
              <>
                What we <em>believe</em>.
              </>
            }
            lede="Three rules that shape every site, campaign and follow-up we build."
          />
          <div className="svc-grid svc-grid--3">
            {beliefs.map((b, i) => (
              <div className="card svc reveal-up" key={b.title}>
                <span className="svc__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="build-title">
        <div className="container">
          <SectionHead
            id="build-title"
            title={
              <>
                What we <em>build</em>.
              </>
            }
            lede="Systems over isolated deliverables."
          />
          <div className="svc-grid svc-grid--3">
            {systemPillars.map((p) => (
              <div className="card svc reveal-up" key={p.index}>
                <span className="svc__n">{p.index}</span>
                <h3>{p.title}</h3>
                <p>{undash(p.summary)}</p>
              </div>
            ))}
          </div>
          <p className="more-link reveal">
            <Link href="/services">
              All {services.length} services{" "}
              <ArrowRight width={14} height={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="sec sec--paper center" aria-labelledby="work-title">
        <div className="container">
          <SectionHead
            id="work-title"
            center
            title={
              <>
                How we <em>work</em>.
              </>
            }
            lede="Find the leak before spending more money."
          />
          <ProcessSteps steps={processSteps} />
        </div>
      </section>

      <section className="sec" aria-labelledby="who-title">
        <div className="container">
          <SectionHead
            id="who-title"
            title={
              <>
                Who we <em>build for</em>.
              </>
            }
            lede="Companies that sell services and depend on booked opportunities."
          />
          <IndustryTiles items={industries.slice(0, 6)} compact />
          <p className="more-link reveal">
            <Link href="/industries">
              All {industries.length} industries{" "}
              <ArrowRight width={14} height={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <Faq
        paper
        title={
          <>
            Questions about <em>Simplufy</em>.
          </>
        }
        items={pickFaqs([
          "What makes Simplufy different from a typical marketing agency?",
          "What industries does Simplufy work with?",
          "What tech stack does Simplufy use for client websites?",
          "How do we get started?",
        ])}
      />
      <JsonLd
        data={webPageSchema({
          type: "AboutPage",
          name: "About Simplufy",
          description: metadata.description as string,
          href: "/about",
        })}
      />
    </>
  );
}
