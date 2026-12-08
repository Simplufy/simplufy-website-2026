import type { Metadata } from "next";
import Link from "next/link";
import { Faq, ProcessSteps } from "@/components/onepage/blocks";
import { vsl } from "@/components/onepage/data";
import {
  Arrow,
  Book,
  Breadcrumbs,
  SectionHead,
  Sky,
} from "@/components/onepage/shell";
import {
  JsonLd,
  pageMeta,
  pickFaqs,
  webPageSchema,
} from "@/components/onepage/seo";
import { VslPlayer } from "@/components/onepage/vsl";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "How It Works: Turn Paid Leads Into Booked Jobs",
  description:
    "Watch the 3-minute walkthrough: how Simplufy turns the leads service businesses already pay for into booked jobs, then book a free audit.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <section className="hero vsl" aria-labelledby="page-title">
        <Sky hero />
        <div className="hero__content vsl__content">
          <Breadcrumbs
            crumbs={[{ name: "How it works", href: "/how-it-works" }]}
          />
          <h1 className="hero__title vsl__title-h" id="page-title">
            Stop losing the leads you <em>already paid for</em>.
          </h1>
          <p className="hero__sub vsl__sub">
            For service businesses running ads. Watch how we fix the page, the
            ads and the follow-up so more of your leads turn into booked jobs.
          </p>

          <div className="vsl__frame window-rise">
            <VslPlayer
              src={vsl.src}
              poster={vsl.poster}
              title="The 3-minute walkthrough"
              length="3 min"
              chapters={["The leaks", "The system", "The free audit"]}
            />
          </div>

          <div className="vsl__cta">
            <Book className="btn btn--ink btn--lg vsl__btn">
              Book my free audit <Arrow />
            </Book>
            <p className="hero__fine vsl__fine">
              <span>Free 30-minute audit. No obligation.</span>
              <span>$83,260 in pipeline for Detail Depot</span>
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec--paper center" aria-labelledby="next-title">
        <div className="container">
          <SectionHead
            id="next-title"
            center
            title={
              <>
                What happens after you <em>book</em>.
              </>
            }
            lede="One call, one audit, then a plan built around booked jobs, not clicks."
          />
          <ProcessSteps steps={processSteps} />
          <p className="more-link reveal">
            <Link href="/case-studies">
              See client results <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <Faq
        title={
          <>
            Questions before you <em>book</em>.
          </>
        }
        items={pickFaqs([
          "How do you decide what to fix first?",
          "How do we get started?",
          "Why do service businesses need more than a nice-looking website?",
          "Can the website use GoHighLevel forms and booking calendars?",
        ])}
      />
      <JsonLd
        data={webPageSchema({
          name: "How Simplufy works",
          description: metadata.description as string,
          href: "/how-it-works",
        })}
      />
    </>
  );
}
