import type { Metadata } from "next";
import Link from "next/link";
import { ProcessSteps } from "@/components/onepage/blocks";
import { vsl } from "@/components/onepage/data";
import { Arrow, Book, SectionHead, Sky } from "@/components/onepage/shell";
import { VslPlayer } from "@/components/onepage/vsl";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Watch the 3-minute walkthrough: how Simplufy turns the leads service businesses already pay for into booked jobs.",
};

export default function HowItWorksPage() {
  return (
    <>
      <section className="hero vsl" aria-labelledby="page-title">
        <Sky hero />
        <div className="hero__content vsl__content">
          <p className="vsl__kicker">For service businesses running ads</p>
          <h1 className="hero__title vsl__title-h" id="page-title">
            Stop losing the leads you <em>already paid for</em>.
          </h1>
          <p className="hero__sub vsl__sub">
            Watch the 3-minute walkthrough: how we fix the page, the ads and the follow-up so more of your leads turn into booked jobs.
          </p>

          <div className="vsl__frame window-rise">
            <VslPlayer
              src={vsl.src}
              poster={vsl.poster}
              title="The 3-minute walkthrough"
              length="3 min"
              chapters={["Get found", "Get chosen", "Get booked"]}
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
    </>
  );
}
