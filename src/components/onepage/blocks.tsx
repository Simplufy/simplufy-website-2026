import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CaseStudy, Industry, Service } from "@/lib/content";
import { undash } from "./data";
import { ServiceLogos } from "./service-logos";
import { Arrow, Book } from "./shell";
import { faqSchema, JsonLd } from "./seo";

/** Building blocks shared by the services, industries and results pages. */

const More = ({ children }: { children: React.ReactNode }) => (
  <span className="card__more">
    {children} <ArrowRight width={14} height={14} aria-hidden="true" />
  </span>
);

/** Photo tiles for industries. */
export function IndustryTiles({ items, compact, strip }: { items: Industry[]; compact?: boolean; strip?: boolean }) {
  return (
    <div className={`itiles${compact || strip ? " itiles--compact" : ""}${strip ? " itiles--strip" : ""}`}>
      {items.map((ind) => (
        <Link key={ind.slug} href={ind.href} className={strip ? "itile" : "itile reveal-up"}>
          {ind.image && <img src={ind.image} alt="" loading={strip ? "eager" : "lazy"} />}
          <span className="itile__shade" />
          <span className="itile__body">
            <b>{ind.name}</b>
            {!compact && !strip && <span>{ind.benefit}</span>}
            <More>See the system</More>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Compact service links. */
export function ServiceLinks({ items }: { items: Service[] }) {
  return (
    <div className="slinks">
      {items.map((s, i) => (
        <Link key={s.slug} href={s.href} className="slink reveal-up">
          <span className="slink__n">{String(i + 1).padStart(2, "0")}</span>
          <b>{s.name}</b>
          <span className="slink__s">{undash(s.summary)}</span>
          <More>See the service</More>
        </Link>
      ))}
    </div>
  );
}

/** Three-step process cards (Audit, Build, Improve). */
export function ProcessSteps({ steps }: { steps: { index: string; title: string; summary: string }[] }) {
  return (
    <ol className="steps3">
      {steps.map((st, i) => (
        <li key={st.index} className="v3-card reveal-up">
          <span className="steps3__n">
            <i>{st.index}</i>
            {i < steps.length - 1 && <span className="steps3__line" />}
          </span>
          <h3>{st.title}</h3>
          <p>{undash(st.summary)}</p>
        </li>
      ))}
    </ol>
  );
}

/** Result cards. The first can be shown wide with a red panel. */
export function CaseCards({ items, featureFirst, extra }: { items: CaseStudy[]; featureFirst?: boolean; extra?: React.ReactNode }) {
  return (
    <div className={`cstudies${items.length === 2 && !extra ? " cstudies--two" : ""}`}>
      {items.map((c, i) =>
        featureFirst && i === 0 ? (
          <article className="wide reveal-up" key={c.slug}>
            <div className="case-panel" aria-hidden="true">
              {c.chips.map((ch) => (
                <span key={ch}>{ch}</span>
              ))}
            </div>
            <div>
              <small>{c.name}</small>
              <strong>{c.metric}</strong>
              <em>{c.metricLabel}</em>
              <p>{undash(c.summary)}</p>
              <span>{c.chips.join(" · ")}</span>
              <Link className="card__more" href={c.href}>
                Read the case study <ArrowRight width={14} height={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ) : (
          <article className="reveal-up" key={c.slug}>
            <div>
              <small>{c.name}</small>
              <strong>{c.metric}</strong>
              <em>{c.metricLabel}</em>
              <p>{undash(c.summary)}</p>
              <span>{c.chips.join(" · ")}</span>
              <Link className="card__more" href={c.href}>
                Read the case study <ArrowRight width={14} height={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ),
      )}
      {extra}
    </div>
  );
}

/** State Termite has no case study page yet, so it renders as a plain card. */
export const StateTermiteCard = () => (
  <article className="reveal-up">
    <div>
      <small>Pest control · State Termite</small>
      <strong>Since 1933</strong>
      <em>modernized</em>
      <p>Modernizing a brand that has served customers since 1933 with lead capture, call tracking and reviews.</p>
      <span>Lead capture · Call tracking · Reviews</span>
    </div>
  </article>
);

/** FAQ accordion. Always emits matching FAQPage schema. */
export function Faq({ title, items, paper }: { title: React.ReactNode; items: { question: string; answer: string }[]; paper?: boolean }) {
  return (
    <section className={`faq${paper ? " faq--paper" : ""}`} id="faq" aria-labelledby="faq-title">
      <JsonLd data={faqSchema(items)} />
      <div className="container faq__grid">
        <h2 className="h2 reveal" id="faq-title">
          {title}
        </h2>
        <div className="faq__list">
          {items.map((f, i) => (
            <details key={f.question} open={i === 0}>
              <summary>{undash(f.question)}</summary>
              <p>{undash(f.answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Light pill links to services, each with its platform marks. */
export function ServicePills({ items }: { items: Service[] }) {
  return (
    <div className="spills">
      {items.map((s) => (
        <Link key={s.slug} href={s.href} className="spill reveal-up">
          <ServiceLogos slug={s.slug} max={2} />
          <b>{s.name}</b>
          <ArrowRight width={15} height={15} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}

/** Process as one compact panel: heading and CTA on the left, the steps on a line to the right. */
export function ProcessStrip({
  steps,
  title,
  lede,
}: {
  steps: { index: string; title: string; summary: string }[];
  title: React.ReactNode;
  lede?: string;
}) {
  return (
    <div className="pstrip reveal-up">
      <div className="pstrip__head">
        <h2 className="h2">{title}</h2>
        {lede && <p>{undash(lede)}</p>}
        <Book className="btn btn--ink">
          Book a free audit <Arrow />
        </Book>
      </div>
      <ol className="pstrip__steps">
        {steps.map((st) => (
          <li key={st.index}>
            <i>{st.index}</i>
            <b>{st.title}</b>
            <span>{undash(st.summary)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Dark band (the homepage AI section style) with items shown as entries in a terminal window. */
export function DarkLog({
  id,
  title,
  lede,
  url,
  label,
  items,
}: {
  id: string;
  title: React.ReactNode;
  lede?: string;
  url: string;
  label: string;
  items: { title: string; summary: string }[];
}) {
  return (
    <section className="dark dlog" aria-labelledby={id}>
      <div className="dark__glow" />
      <div className="dark__reeds" />
      <div className="container dark__grid">
        <div className="reveal">
          <h2 className="h2 h2--light" id={id}>
            {title}
          </h2>
          {lede && <p className="lede lede--light">{undash(lede)}</p>}
          <div className="dark__ctas">
            <Book className="btn btn--white btn--lg">
              Book a free audit <Arrow />
            </Book>
          </div>
        </div>
        <div className="term reveal-up">
          <div className="term__bar">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="window__url">{url}</span>
            <span className="window__live">
              <i /> <span>Live</span>
            </span>
          </div>
          <ol className="term__body dlog__list">
            {items.map((it, i) => (
              <li key={it.title} className="dlog__item">
                <span className="t-tool">
                  <span>{label}</span>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <b>{undash(it.title)}</b>
                <p>{undash(it.summary)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
