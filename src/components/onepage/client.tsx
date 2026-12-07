"use client";

import Lenis from "lenis";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BOOKING_URL, navItems } from "./data";

// Sections carry scroll-margin-top: 72px, which Lenis already honours.
const NAV_OFFSET = 0;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Lenis smooth scrolling + in-page anchors ---------- */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const lenis = reduce ? null : new Lenis({ lerp: 0.1, smoothWheel: true });
    let raf = 0;
    if (lenis) {
      const loop = (t: number) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#top" ? document.body : document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      history.pushState(null, "", id);
      if (lenis) {
        // Content above can change height mid-scroll (the hero animation does on mobile),
        // so re-aim once the first scroll lands.
        const settle = (tries: number) => {
          if (id === "#top" || tries <= 0) return;
          const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
          if (Math.abs(target.getBoundingClientRect().top - margin) > 2)
            lenis.scrollTo(target, { offset: NAV_OFFSET, duration: 0.5, onComplete: () => settle(tries - 1) });
        };
        lenis.scrollTo(id === "#top" ? 0 : target, { offset: NAV_OFFSET, onComplete: () => settle(3) });
      }
      else target.scrollIntoView({ block: "start" });
    };
    document.addEventListener("click", onClick);

    // Honour a hash on first load (e.g. simplufy.com/#plans).
    if (location.hash && lenis) {
      const t = document.querySelector<HTMLElement>(location.hash);
      if (t) setTimeout(() => lenis.scrollTo(t, { offset: NAV_OFFSET, immediate: true }), 50);
    }

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
  return null;
}

/* ---------- reveal on scroll ---------- */
/**
 * Fades blocks in as they scroll into view. Inner pages share a layout, so client-side
 * navigation swaps the page without remounting this: a MutationObserver picks up the new blocks.
 */
export function Reveals() {
  useEffect(() => {
    const SEL = ".op .reveal:not(.is-in), .op .reveal-up:not(.is-in)";
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      const showAll = () => document.querySelectorAll<HTMLElement>(SEL).forEach((el) => el.classList.add("is-in"));
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = () =>
      document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    scan();
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan()));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(queued);
    };
  }, []);
  return null;
}

/* ---------- nav ---------- */
/** base is "" on the homepage and "/" on inner pages, so section links point home. */
export function Nav({ brand, base = "", current }: { brand: ReactNode; base?: string; current?: string }) {
  const href = (n: (typeof navItems)[number]) => n.page ?? base + n.href;
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`nav${solid || open ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="nav__inner">
        <a href={base || "#top"} className="brand" aria-label={base ? "Simplufy home" : "Simplufy, back to top"}>
          {brand}
        </a>
        <nav className="nav__links" aria-label="Sections">
          {navItems.map((n) => (
            <a key={n.href} href={href(n)} aria-current={current && n.page === current ? "page" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          <a href={base + "#faq"} className="nav__login">
            FAQ
          </a>
          <a className="btn btn--white btn--sm" href={BOOKING_URL} target="_blank" rel="noopener">
            Book a call
          </a>
          <button
            type="button"
            className="nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="op-nav-sheet"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="nav__sheet" id="op-nav-sheet" onClick={() => setOpen(false)}>
        {navItems.map((n) => (
          <a key={n.href} href={href(n)}>
            {n.label}
          </a>
        ))}
        <a href={base + "#faq"}>FAQ</a>
        <a className="btn" href={BOOKING_URL} target="_blank" rel="noopener">
          Book a free audit
        </a>
      </div>
    </header>
  );
}

/* ---------- pinned card stack (How it works) ---------- */
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (c1: string, c2: string, t: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [a, b] = [p(c1), p(c2)];
  return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(",")})`;
};

export function Stack({ cards, youIndex }: { cards: ReactNode[]; youIndex: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const inner = useRef<(HTMLDivElement | null)[]>([]);
  const dots = useRef<(HTMLElement | null)[]>([]);
  const n = cards.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seg = 1 / n;
    let raf = 0;

    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? clamp01(-r.top / span) : 0;

      for (let i = 0; i < n; i++) {
        // incoming card: slides from 110% to 0 over its segment
        const start = i === 0 ? 0 : (i - 1) * seg + seg * 0.1;
        const end = i === 0 ? 0.0001 : i * seg;
        const t = i === 0 ? 1 : clamp01((p - start) / (end - start));
        const slot = slots.current[i];
        if (slot) slot.style.transform = t >= 1 ? "none" : `translateY(${lerp(110, 0, t)}%)`;

        // depth: how many later cards are covering this one
        let depth = 0;
        for (let g = i + 1; g < n; g++) {
          const v = g * seg;
          const y = (g - 1) * seg + seg * 0.1;
          if (p >= v) depth += 1;
          else if (p > y) depth += (p - y) / (v - y);
        }
        const card = inner.current[i];
        if (card) {
          card.style.transform = `translateY(${-depth * 18}px) scale(${1 - depth * 0.035})`;
          card.style.opacity = String(1 - Math.min(depth, 2) * 0.12);
        }

        const dot = dots.current[i];
        if (dot) {
          const on = i === 0 ? 1 : t;
          dot.style.width = `${lerp(6, 22, on)}px`;
          dot.style.backgroundColor = mix("#d9d1c5", i === youIndex ? "#ff8a3d" : "#fc0000", on);
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [n, youIndex]);

  return (
    <div className="stack" ref={ref} style={{ height: `${n * 80}vh` }}>
      <div className="stack__pin">
        <div className="container" style={{ height: "100%", display: "flex", alignItems: "center" }}>
          <div className="stack__cards">
            {cards.map((c, i) => (
              <div
                key={i}
                className="stack__slot"
                style={{ zIndex: i + 1, transform: i === 0 ? "none" : "translateY(110%)" }}
                ref={(el) => {
                  slots.current[i] = el;
                }}
              >
                <div
                  className={`scard${i === youIndex ? " scard--you" : ""}`}
                  ref={(el) => {
                    inner.current[i] = el;
                  }}
                >
                  {c}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="stack__dots" aria-hidden="true">
          {cards.map((_, i) => (
            <i
              key={i}
              ref={(el) => {
                dots.current[i] = el;
              }}
              style={{ width: i === 0 ? 22 : 6, backgroundColor: i === 0 ? "#fc0000" : "#d9d1c5" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- hero lead-flow animation ---------- */
type NodeState = "idle" | "run" | "done" | "you";
const NODES = [
  { t: "Search", i: "1", s: "Google + LSA", ico: "search" },
  { t: "Page", i: "2", s: "Roof repair page", ico: "page" },
  { t: "Lead", i: "3", s: "Form or call", ico: "lead" },
  { t: "Reply", i: "4", s: "Text in 38 sec", ico: "reply" },
  { t: "Booked", i: "5", s: "On the calendar", ico: "cal" },
] as const;

export const Ico = ({ k }: { k: string }) => {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (k) {
    case "search":
      return <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" {...p} /><path d="M20 20l-4.2-4.2" {...p} /></svg>;
    case "page":
      return <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2.5" {...p} /><path d="M4 9h16M8 13h8M8 16h5" {...p} /></svg>;
    case "lead":
      return <svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5" {...p} /><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5" {...p} /></svg>;
    case "reply":
      return <svg viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4h0A2 2 0 0 1 4 14z" {...p} /></svg>;
    default:
      return <svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2.5" {...p} /><path d="M4 10h16M9 3v4M15 3v4" {...p} /></svg>;
  }
};

/** Steps 0..9 then loop. */
export function HeroFlow() {
  const [step, setStep] = useState(0);
  const [reset, setReset] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const t = window.setTimeout(() => setStep(8), 0);
      return () => window.clearTimeout(t);
    }
    let s = 0;
    const id = window.setInterval(() => {
      s += 1;
      if (s === 10) {
        setReset(true);
        return;
      }
      if (s > 10) {
        s = 0;
        setReset(false);
      }
      setStep(s);
    }, 1300);
    return () => window.clearInterval(id);
  }, []);

  // step k: node floor(k/2)... simple timeline
  const state = (i: number): NodeState => {
    const runAt = i * 2;
    if (i === 4 && step >= 8) return "done";
    if (i === 4 && step >= 7) return "you";
    if (step > runAt + 1) return "done";
    if (step >= runAt) return "run";
    return "idle";
  };
  const label: Record<NodeState, string> = { idle: "Waiting", run: "Working", done: "Done", you: "Booking" };
  const banner =
    step >= 8
      ? { cls: "is-live", b: "Inspection booked for Thursday, 10:00 AM.", s: "Added to the calendar and the pipeline. Owner notified by text." }
      : step >= 6
        ? { cls: "is-you", b: "Lead replied. Picking a time.", s: "Two open slots offered from your real calendar." }
        : { cls: "", b: "Watching for new leads.", s: "Every form, call and missed call lands here." };

  return (
    <div className={`mc mc-fade${reset ? " is-reset" : ""}`}>
      <aside className="mc__side" aria-hidden="true">
        <div className="mc__logo">
          <img src="/brand/simplufy-s-logo.png" alt="" />
          Simplufy
        </div>
        <span className="mc__nav">Overview</span>
        <span className="mc__nav is-on">Lead flow</span>
        <span className="mc__nav">Pipeline</span>
        <span className="mc__nav">Campaigns</span>
        <span className="mc__nav">Reports</span>
        <span className="mc__label">Setup</span>
        <span className="mc__nav">Website</span>
        <span className="mc__nav">CRM</span>
        <span className="mc__nav">Calendars</span>
      </aside>
      <div className="mc__main">
        <div className="mc__head">
          <div>
            <div className="mc__title">
              Lead flow for Halyard Roofing <span className="pill pill--ok">Live</span>
            </div>
            <p className="mc__goal">
              <b>Goal</b>40 booked inspections a month from Search and LSA.
            </p>
          </div>
          <div className={`mc__banner ${banner.cls}`}>
            <span className="mc__hand">
              <Ico k={step >= 8 ? "cal" : "reply"} />
            </span>
            <div>
              <b>{banner.b}</b>
              <span className="sub">{banner.s}</span>
            </div>
          </div>
        </div>
        <div className="mc__canvas">
          {NODES.map((nd, i) => {
            const st = state(i);
            return (
              <FragmentNode key={nd.t} index={i} edgeOn={step >= i * 2}>
                <div className={`node is-${st}`}>
                  <span className="node__ico">
                    <Ico k={nd.ico} />
                  </span>
                  <div>
                    <b>
                      <i>{nd.i}</i> {nd.t}
                    </b>
                    <small>{nd.s}</small>
                    <span className="st">{label[st]}</span>
                  </div>
                </div>
              </FragmentNode>
            );
          })}
          <div className={`branch branch--a${step >= 3 ? " is-on" : ""}`}>
            <div className={`sub${step >= 3 ? " is-in" : ""}`}>
              <b>Storm damage roof repair</b>
              <small>Page view · 1m 42s</small>
            </div>
            <div className={`sub${step >= 4 ? " is-in" : ""}`}>
              <b>“Free inspection” form</b>
              <small>Submitted 9:41 PM</small>
            </div>
          </div>
          <div className={`branch branch--b${step >= 6 ? " is-on" : ""}`}>
            <div className={`sub${step >= 6 ? " is-in" : ""}`}>
              <b>“Hi Dana, this is Halyard…”</b>
              <small>Auto-text · 38 sec</small>
            </div>
          </div>
          <div className={`branch branch--c${step >= 7 ? " is-on" : ""}${step >= 8 ? " is-live" : ""}`}>
            <div className={`launch${step >= 7 ? " is-in" : ""}${step >= 8 ? " is-live" : ""}`}>
              <div className="launch__top">
                <b>Booking card</b>
                <span className={`pill ${step >= 8 ? "pill--ok" : "pill--you"}`}>
                  {step >= 8 ? "Booked" : "Confirming"}
                </span>
              </div>
              <dl>
                <dt>Source</dt>
                <dd>Google LSA</dd>
                <dt>First reply</dt>
                <dd>38 sec</dd>
                <dt>Slot</dt>
                <dd>Thu 10:00 AM</dd>
              </dl>
              <div className="launch__btns">
                <span className={`ok${step === 7 ? " is-pulse" : ""}${step >= 8 ? " is-done" : ""}`}>{step >= 8 ? "Confirmed" : "Confirm"}</span>
                <span>Reschedule</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FragmentNode({ index, edgeOn, children }: { index: number; edgeOn: boolean; children: ReactNode }) {
  return (
    <>
      {index > 0 && <div className={`edge${edgeOn ? " is-on" : ""}`} style={{ gridColumn: index * 2 }} aria-hidden="true" />}
      <div style={{ gridColumn: index * 2 + 1, gridRow: 1, minWidth: 0 }}>{children}</div>
    </>
  );
}

/* ---------- channel chat (Every lead gets an answer) ---------- */
const CHANNELS = [
  {
    key: "Text",
    color: "#0c0c0c",
    head: "Text · Brightwake Detail",
    meta: "(727) 555-0142",
    me: "Hi, do you do ceramic coating on a Model Y? How much?",
    ai: "Yes! Most Model Ys land in our 5-year package. We can check your paint and give an exact price. Thursday 10 AM or Friday 2 PM?",
    ok: "Book Thursday 10 AM",
    svg: <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4A2 2 0 0 1 4 14z" />,
  },
  {
    key: "Missed call",
    color: "#b00000",
    head: "Missed call · Halyard Roofing",
    meta: "9:58 PM",
    me: "Missed call from (813) 555-0187",
    ai: "Sorry we missed you, this is Halyard Roofing. Is this about a repair or a new roof? Reply here and we will get you on the schedule.",
    ok: "Auto-text sent in 4 sec",
    svg: <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />,
  },
  {
    key: "Email",
    color: "#6e0000",
    head: "Email · Northpoint Owners Coaching",
    meta: "Form reply",
    me: "Applied for the 12-week program. What happens next?",
    ai: "Thanks, Chris. Next is a 20-minute fit call with a coach. Pick any open time on the calendar link below and you will get a reminder the day before.",
    ok: "Open calendar",
    svg: <path d="M3.5 6.5A2.5 2.5 0 0 1 6 4h12a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5zM4 7l8 6 8-6" />,
  },
  {
    key: "Web chat",
    color: "#d90000",
    head: "Web chat · Lumen Skin Studio",
    meta: "lumenskinstudio.com",
    me: "Is there a consult fee for Botox?",
    ai: "No fee for the consult. You will meet a nurse injector who walks through areas and pricing. We have openings this Wednesday evening.",
    ok: "Book Wednesday 6 PM",
    svg: <path d="M12 3a9 9 0 0 1 0 18H4l2-3A9 9 0 0 1 12 3zM8 11h.01M12 11h.01M16 11h.01" />,
  },
];

export function Channels({ intro }: { intro: ReactNode }) {
  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(2);
  const first = useRef(true);
  const c = CHANNELS[idx];

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    const a = window.setTimeout(() => setShown(1), 250);
    const b = window.setTimeout(() => setShown(2), 1100);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [idx]);

  const pick = (i: number) => {
    if (i === idx) return;
    setIdx(i);
    setShown(prefersReducedMotion() ? 2 : 0);
  };

  return (
    <div className="container chan__grid">
      <div>
        {intro}
        <div className="chn" role="tablist" aria-label="Lead channels">
          {CHANNELS.map((ch, i) => (
            <button key={ch.key} type="button" role="tab" aria-selected={i === idx} className={i === idx ? "on" : ""} onClick={() => pick(i)}>
              <span className="chn__ic" style={{ background: ch.color }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {ch.svg}
                </svg>
              </span>
              {ch.key}
            </button>
          ))}
        </div>
      </div>
      <div className="chat reveal-up" role="tabpanel" aria-live="polite">
        <div className="chat__bar" aria-hidden="true">
          <span className="dots"><i /><i /><i /></span>
          <span className="window__url">inbox.simplufy.com</span>
          <span className="window__live"><i /> <span>Live</span></span>
        </div>
        <div className="chat__screen">
        <div className="chat__h">
          <i style={{ background: c.color }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              {c.svg}
            </svg>
          </i>
          {c.head}
          <span>{c.meta}</span>
        </div>
        <div className="chat__b">
          <div className={`msg msg--me${shown < 1 ? " hid" : ""}`}>{c.me}</div>
          <div className={`msg msg--ai${shown < 2 ? " hid" : ""}`}>
            <b>AI assistant, trained on the business</b>
            {c.ai}
            <div>
              <span className="msg__ok">{c.ok}</span>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- URL bar (audit request) ---------- */
export function AuditBar() {
  const [site, setSite] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <>
      <form
        className="urlbar"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          window.open(BOOKING_URL, "_blank", "noopener");
        }}
      >
        <label className="sr-only" htmlFor="op-url">
          Your website
        </label>
        <span className="urlbar__pre">https://</span>
        <input id="op-url" value={site} onChange={(e) => setSite(e.target.value)} placeholder="yourbusiness.com" autoComplete="url" inputMode="url" />
        <button className="btn btn--ink" type="submit">
          Audit my site
        </button>
      </form>
      <p className="preview__status">
        {sent
          ? "Booking opened in a new tab. Bring this URL to the call and we will review it live."
          : "Pick a time and we will review your site, ads and follow-up live on a free 30-minute call."}
      </p>
    </>
  );
}

/* ---------- path mock for inner pages: steps light up one by one, the log fills in ---------- */
const PATH_ICONS = ["search", "page", "lead", "reply", "cal"];
export function PathFlow({
  title,
  steps,
  log,
}: {
  title: string;
  steps: { label: string; detail?: string }[];
  log: string[];
}) {
  const n = steps.length;
  const end = n * 2;
  const [step, setStep] = useState(0);
  const [reset, setReset] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const t = window.setTimeout(() => setStep(end), 0);
      return () => window.clearTimeout(t);
    }
    let s = 0;
    const id = window.setInterval(() => {
      s += 1;
      if (s === end + 3) {
        setReset(true);
        return;
      }
      if (s > end + 3) {
        s = 0;
        setReset(false);
      }
      setStep(Math.min(s, end));
    }, 1000);
    return () => window.clearInterval(id);
  }, [end]);

  const state = (i: number): NodeState => (step > i * 2 + 1 ? "done" : step >= i * 2 ? "run" : "idle");
  const label: Record<NodeState, string> = { idle: "Waiting", run: "Working", done: "Done", you: "" };
  const shownLog = Math.min(log.length, Math.ceil((step / end) * log.length));
  const finished = step >= end;

  return (
    <div className={`pflow mc-fade${reset ? " is-reset" : ""}`}>
      <div className="pflow__head">
        <div className="mc__title">
          {title} <span className="pill pill--ok">Live</span>
        </div>
        <span className={`pflow__count${finished ? " is-done" : ""}`}>
          {finished ? "Booked" : `Step ${Math.min(Math.floor(step / 2) + 1, n)} of ${n}`}
        </span>
      </div>
      <div className="pflow__body">
        <ol className="pflow__path">
          {steps.map((sp, i) => {
            const st = state(i);
            return (
              <li key={sp.label} className={`node is-${st}`}>
                <span className="node__ico">
                  <Ico k={PATH_ICONS[Math.round((i / Math.max(n - 1, 1)) * (PATH_ICONS.length - 1))]} />
                </span>
                <div>
                  <b>
                    <i>{i + 1}</i> {sp.label}
                  </b>
                  {sp.detail && <small>{sp.detail}</small>}
                </div>
                <span className="st">{label[st]}</span>
              </li>
            );
          })}
        </ol>
        <div className="pflow__log" aria-hidden="true">
          <span className="pflow__logh">Activity</span>
          {log.map((l, i) => (
            <div key={l} className={`pflow__line${i < shownLog ? " is-in" : ""}`}>
              <time>{`9:${String(14 + i * 6).padStart(2, "0")}`}</time>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
