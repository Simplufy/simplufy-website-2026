import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { IndustryTiles, ProcessSteps, Faq } from "@/components/onepage/blocks";
import { industries } from "@/components/onepage/data";
import { HeroWindow, PageHero, SectionHead } from "@/components/onepage/shell";
import { processSteps } from "@/lib/content";
import {
  JsonLd,
  pageMeta,
  pickFaqs,
  webPageSchema,
} from "@/components/onepage/seo";

export const metadata: Metadata = pageMeta({
  title: "Marketing for Contractors, Med Spas, Auto Shops and More",
  description:
    "Marketing systems for auto detailing, roofing, plumbing, pest control, med spas, education, B2B services and more, built around how each buyer decides.",
  path: "/industries",
});

/** Hero board: the same pipeline, four kinds of buyer. */
const markets = [
  {
    title: "Trades",
    leads: [
      { n: "Dana R.", s: "Roof repair · LSA", e: "Texted 38s", g: false },
      { n: "Luis P.", s: "Water heater · Search", e: "Booked", g: true },
    ],
  },
  {
    title: "Auto",
    leads: [
      {
        n: "Marcus T.",
        s: "Ceramic coating · Meta",
        e: "Quote sent",
        g: false,
      },
      { n: "Kim A.", s: "Window tint · Search", e: "Booked", g: true },
    ],
  },
  {
    title: "Clinics",
    leads: [
      { n: "Priya S.", s: "Botox consult · Meta", e: "Texted 41s", g: false },
      { n: "Jen O.", s: "Laser consult · Web", e: "Booked", g: true },
    ],
  },
  {
    title: "B2B and coaching",
    leads: [
      { n: "Chris B.", s: "12-week program · Meta", e: "Call set", g: true },
      { n: "Ava L.", s: "Ops audit · Search", e: "Replied", g: false },
    ],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", href: "/industries" }]}
        title={
          <>
            Built for businesses that <em>sell services</em>.
          </>
        }
        sub="Trades, auto shops, clinics, coaches and B2B firms. One system for getting found and booked, tuned to how your buyer decides."
        secondary={{ href: "#all-industries", label: "Find your industry" }}
      >
        <HeroWindow url="pipeline.simplufy.com">
          <div className="pscreen">
            <div className="board board--static">
              {markets.map((m, mi) => (
                <div className="board__col" key={m.title}>
                  <h5>
                    {m.title} <span>{m.leads.length}</span>
                  </h5>
                  {m.leads.map((l, i) => (
                    <div
                      className="lead sysmap__lead"
                      key={l.n}
                      style={{
                        animationDelay: `${0.5 + mi * 0.15 + i * 0.1}s`,
                      }}
                    >
                      <b>{l.n}</b>
                      <small>{l.s}</small>
                      <em className={l.g ? "g" : ""}>{l.e}</em>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </HeroWindow>
      </PageHero>

      <section
        className="sec sec--paper"
        id="all-industries"
        aria-labelledby="all-title"
      >
        <div className="container">
          <SectionHead
            id="all-title"
            title={
              <>
                Find <em>your</em> industry.
              </>
            }
            lede="Each page shows where leads leak in that market, what we build and the path from first search to booked job."
          />
          <IndustryTiles items={industries} />
        </div>
      </section>

      <section className="sec" aria-labelledby="how-title">
        <div className="container">
          <SectionHead
            id="how-title"
            center
            title={
              <>
                Same process in <em>every</em> market.
              </>
            }
            lede="We start with an audit of your site, ads and follow-up, then build and improve around booked jobs."
          />
          <ProcessSteps steps={processSteps} />
          <p className="more-link more-link--center reveal">
            <Link href="/case-studies">
              See client results{" "}
              <ArrowRight width={14} height={14} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <Faq
        paper
        title={
          <>
            Questions about <em>your industry</em>.
          </>
        }
        items={pickFaqs([
          "What industries does Simplufy work with?",
          "Do you work with ecommerce or SaaS companies?",
          "Can you build pages for specific services and industries?",
          "Can you help with local SEO and map visibility?",
          "How do you decide what to fix first?",
        ])}
      />
      <JsonLd
        data={webPageSchema({
          type: "CollectionPage",
          name: "Industries Simplufy serves",
          description: metadata.description as string,
          href: "/industries",
        })}
      />
    </>
  );
}
