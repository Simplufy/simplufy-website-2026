import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Nav, Reveals, SmoothScroll } from "./client";
import { BOOKING_URL, industries, navItems, services } from "./data";
import "./onepage.css";
import { breadcrumbSchema, JsonLd, type Crumb } from "./seo";

/** Shared pieces of the Simplufy one-page look, used by the homepage and the inner pages. */

export const Arrow = () => <ArrowRight className="arrow" aria-hidden="true" />;

export const Brand = () => (
  <>
    <img className="brand__mark" src="/brand/simplufy-s-logo.png" alt="" width={24} height={24} />
    <span className="brand__word">Simplufy</span>
  </>
);

export const Book = ({ className, children }: { className: string; children: ReactNode }) => (
  <a className={className} href={BOOKING_URL} target="_blank" rel="noopener">
    {children}
  </a>
);

/** Red sky behind heroes and the closing call to action. */
export const Sky = ({ hero }: { hero?: boolean }) => (
  <div className="sky">
    <div className="blob blob--c" />
    <div className="blob blob--a" />
    {hero && <div className="blob blob--b" />}
    <div className="horizon" />
    <div className="reeds" />
    <div className="grain" />
  </div>
);

export function FinalCta({ base = "", title }: { base?: string; title?: ReactNode }) {
  return (
    <section className="final" aria-labelledby="final-title">
      <Sky />
      <h2 className="final__title" id="final-title">
        {title ?? (
          <>
            Stop losing leads you <em>already paid for</em>.
          </>
        )}
      </h2>
      <div className="final__ctas">
        <Book className="btn btn--white btn--lg">
          Book your free audit <Arrow />
        </Book>
        <a className="btn btn--glass btn--lg" href={base + "#how-it-works"}>
          See how it works
        </a>
      </div>
      <p className="final__fine">A 30-minute call with the Simplufy team. You leave with a list of fixes.</p>
    </section>
  );
}

export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__grid">
          <div className="foot__brand">
            <a href={base || "#top"} className="brand brand--ink">
              <Brand />
            </a>
            <p>Websites, ads, CRM and AI for service businesses.</p>
            <span className="backed backed--ink">
              <span className="backed__mark">
                <img src="/brand/simplufy-s-logo.png" alt="" width={26} height={26} />
              </span>
              Based in <strong>St. Petersburg, FL</strong>
            </span>
          </div>
          <div className="foot__col">
            <h4>Simplufy</h4>
            {navItems.map((n) => (
              <Link key={n.href} href={n.page ?? base + n.href}>
                {n.label}
              </Link>
            ))}
            <a href={base + "#faq"}>FAQ</a>
          </div>
          <div className="foot__col">
            <h4>Services</h4>
            {services.map((s) => (
              <Link key={s.slug} href={s.href}>
                {s.name}
              </Link>
            ))}
          </div>
          <div className="foot__col">
            <h4>Industries</h4>
            {industries.slice(0, 8).map((s) => (
              <Link key={s.slug} href={s.href}>
                {s.name}
              </Link>
            ))}
            <Link href="/industries">All industries</Link>
          </div>
          <div className="foot__col">
            <h4>Company</h4>
            <Link href="/about">About</Link>
            <Link href="/case-studies">Results</Link>
            <Link href="/resources">Resources</Link>
            <Link href="/contact">Contact</Link>
            <a href={BOOKING_URL} target="_blank" rel="noopener">
              Book a call
            </a>
          </div>
        </div>
        <div className="foot__base">
          <span>© {new Date().getFullYear()} Simplufy. All rights reserved.</span>
          <span>St. Petersburg, Florida</span>
        </div>
      </div>
    </footer>
  );
}

/** Wraps an inner page: menu, smooth scroll, reveals, closing call to action and footer. */
export function Shell({ current, children }: { current?: string; children: ReactNode }) {
  return (
    <div className="op" id="top">
      <SmoothScroll />
      <Reveals />
      <Nav brand={<Brand />} base="/" current={current} />
      <main>{children}</main>
      <FinalCta base="/" />
      <Footer base="/" />
    </div>
  );
}

/** Red-sky hero for inner pages, with an app window underneath. */
export function PageHero({
  crumbs,
  title,
  sub,
  chips,
  secondary,
  children,
}: {
  /** Trail after Home, ending with this page. Rendered visibly and as BreadcrumbList schema. */
  crumbs: Crumb[];
  title: ReactNode;
  sub: ReactNode;
  chips?: string[];
  secondary?: { href: string; label: string };
  children?: ReactNode;
}) {
  return (
    <section className="hero phero" aria-labelledby="page-title">
      <Sky hero />
      <div className="hero__content">
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="hero__title phero__title" id="page-title">
          {title}
        </h1>
        <p className="hero__sub phero__sub">{sub}</p>
        {chips && chips.length > 0 && (
          <ul className="phero__chips">
            {chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        )}
        <div className="hero__ctas">
          <Book className="btn btn--white btn--lg">
            Book a free audit <Arrow />
          </Book>
          {secondary && (
            <Link className="btn btn--glass btn--lg" href={secondary.href}>
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
      {children && <div className="window-wrap phero__win">{children}</div>}
    </section>
  );
}

/** The glass app window used on the red hero. */
export function HeroWindow({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="window window-rise">
      <div className="window__bar">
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
      {children}
    </div>
  );
}

/** The red-bezel app window used on light sections. */
export function AppWindow({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`vframe ${className}`}>
      <div className="vframe__bar">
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
      <div className="vframe__screen vframe__screen--auto">{children}</div>
    </div>
  );
}

export function SectionHead({
  title,
  lede,
  center,
  id,
}: {
  title: ReactNode;
  lede?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-head${center ? " section-head--center" : ""}`}>
      <h2 className="h2 reveal" id={id}>
        {title}
      </h2>
      {lede && <p className={`lede reveal${center ? " lede--center" : ""}`}>{lede}</p>}
    </div>
  );
}

/** Splits "285 leads" into a big value and a label. */
export const splitMetric = (h: string) => {
  const i = h.indexOf(" ");
  return i < 0 ? { v: h, l: "" } : { v: h.slice(0, i), l: h.slice(i + 1) };
};

/** Visible breadcrumb trail (Home / Section / Page) plus its BreadcrumbList schema. */
export function Breadcrumbs({ crumbs, light }: { crumbs: Crumb[]; light?: boolean }) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <>
      <nav className={`backed crumbs${light ? " crumbs--light" : ""}`} aria-label="Breadcrumb">
        <span className="backed__mark">
          <img src="/brand/simplufy-s-logo.png" alt="" width={26} height={26} />
        </span>
        <ol>
          {all.map((c, i) => (
            <li key={c.href + i}>
              {i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
