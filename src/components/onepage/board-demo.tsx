"use client";

import { useEffect, useState } from "react";
import { cls, Fit, useLoop } from "./motion";

/** Demo pipeline: a new lead lands and gets texted, Dana picks a time and moves to Booked. Demo data, not a client. */

type Src = "G" | "f" | "W" | "☎";
const SRC: Record<Src, { bg: string; label: string }> = {
  G: { bg: "#4285f4", label: "Google" },
  f: { bg: "#1877f2", label: "Meta" },
  W: { bg: "#16a34a", label: "Website" },
  "☎": { bg: "#0c0c0c", label: "Call" },
};

type Tone = "r" | "o" | "g" | "n";
type Lead = { ini: string; c: string; name: string; job: string; src: Src; st: string; tone: Tone; v?: string };

const Card = ({ l, className = "", style }: { l: Lead; className?: string; style?: React.CSSProperties }) => (
  <div className={cls("bd-card", className)} style={style}>
    <div className="bd-card__r1">
      <span className="bd-av" style={{ background: l.c }}>
        {l.ini}
      </span>
      <b>{l.name}</b>
      {l.v && <span className="bd-v">{l.v}</span>}
    </div>
    <div className="bd-job">{l.job}</div>
    <div className="bd-card__r2">
      <i className="bd-src" style={{ background: SRC[l.src].bg }} title={SRC[l.src].label}>
        {l.src}
      </i>
      <span className={`bd-st bd-st--${l.tone}`} key={l.st}>
        {l.st}
      </span>
    </div>
  </div>
);

const NEW: Lead[] = [
  { ini: "MT", c: "#7c5cff", name: "Marcus T.", job: "Roof leak repair", src: "G", st: "Texted 52s", tone: "r" },
  { ini: "PS", c: "#e0731a", name: "Priya S.", job: "Gutter replacement", src: "f", st: "Texted 41s", tone: "r" },
  { ini: "JK", c: "#0f9d8a", name: "Jordan K.", job: "Skylight repair", src: "☎", st: "Answered", tone: "r" },
];
const REPLIED: Lead[] = [
  { ini: "EM", c: "#d6336c", name: "Elena M.", job: "Full roof quote", src: "W", st: "Quote sent", tone: "o" },
  { ini: "RB", c: "#5b6b7a", name: "Rob B.", job: "Insurance claim", src: "G", st: "2 times sent", tone: "o" },
];
const BOOKED: Lead[] = [
  { ini: "SW", c: "#2563eb", name: "Sam W.", job: "Inspection · Thu 9 AM", src: "G", st: "Booked", tone: "g" },
  { ini: "LH", c: "#9333ea", name: "Lee H.", job: "Estimate · Fri 2 PM", src: "f", st: "Booked", tone: "g" },
];
const WON: Lead[] = [
  { ini: "AP", c: "#0b5630", name: "Ana P.", job: "Full roof replacement", src: "G", st: "Won", tone: "g", v: "$14,200" },
  { ini: "CB", c: "#b45309", name: "Chris B.", job: "Storm repair", src: "G", st: "Won", tone: "g", v: "$3,850" },
];

// stage geometry: 672 x 415 with four columns, or 340 x 415 with Replied and Booked on phones
const PAD = 14;
const geo = (w: number, n: number) => {
  const colW = (w - PAD * 2 - 9 * (n - 1)) / n;
  return { colW, x: (i: number) => PAD + i * (colW + 9) + 8 };
};

/*
 * Timeline, one tick = 500 ms:
 * 1 Nina lands in New · 2 she is texted · 3 Dana picks Thu 10 AM · 4 Dana lifts
 * 5 Dana slides to Booked · 6 booked, counts and toast · 8 Elena opens her quote · 10 toast leaves
 */
export function BoardDemo() {
  const { ref, t, reset } = useLoop(10, { tick: 500, hold: 3 });
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const W = narrow ? 340 : 672;
  const show = narrow ? [1, 2] : [0, 1, 2, 3];
  const g = geo(W, show.length);

  const nina = t >= 1;
  const lifted = t === 4 || t === 5;
  const moved = t >= 5;
  const booked = t >= 6;

  const ninaLead: Lead = { ini: "NG", c: "#db2777", name: "Nina G.", job: "Hail damage check", src: "G", st: t >= 2 ? "Texted 9s" : "New lead", tone: t >= 2 ? "r" : "n" };
  const dana: Lead = {
    ini: "DR",
    c: "#fc0000",
    name: "Dana R.",
    job: "Roof inspection",
    src: "G",
    st: booked ? "Thu 10 AM ✓" : t >= 3 ? "Chose 10 AM" : "Picking time",
    tone: booked ? "g" : t >= 3 ? "g" : "o",
  };
  const replied = REPLIED.map((l) => (l.name === "Elena M." && t >= 8 ? { ...l, st: "Quote opened", tone: "g" as Tone } : l));

  const cols = [
    { name: "New", dot: "#ff8f80", n: nina ? 4 : 3 },
    { name: "Replied", dot: "#ec2416", n: moved ? 2 : 3 },
    { name: "Booked", dot: "#1f9d5c", n: booked ? 3 : 2 },
    { name: "Won", dot: "#0b5630", n: 2 },
  ];

  return (
    <div ref={ref} className="bd-host" aria-label="Demo pipeline: a new lead is texted in seconds, and a lead named Dana moves from Replied to Booked after picking Thursday at 10 AM.">
      <Fit w={W} h={415}>
        <div className={cls("bd", reset && "is-reset", narrow && "bd--narrow")} style={{ width: W, ["--cols" as string]: show.length }}>
          <div className="bd__top">
            {booked && t < 10 ? (
              <b className="bd-note" key="note">
                <i>✓</i>
                {narrow ? "Dana booked" : "Dana R. booked Thu 10 AM · 3 min after her form"}
              </b>
            ) : (
              <b className="bd-title" key="title">
                {narrow ? "Halyard Roofing" : "Halyard Roofing · this week"}
              </b>
            )}
            <div className="bd__sum">
              <span className={nina ? "is-tick" : ""} key={`l${nina}`}>
                Leads <b>{nina ? 15 : 14}</b>
              </span>
              {!narrow && (
                <span>
                  Avg reply <b>41s</b>
                </span>
              )}
              <span className={booked ? "is-up is-tick" : ""} key={`b${booked}`}>
                Booked <b>{booked ? 5 : 4}</b>
              </span>
            </div>
          </div>
          <div className="bd__cols">
            {cols.map((c, i) =>
              !show.includes(i) ? null : (
                <div className="bd__col" key={c.name}>
                  <div className="bd__ch">
                    <i style={{ background: c.dot }} />
                    {c.name}
                    <em>{c.n}</em>
                  </div>
                  <div className="bd__bar" style={{ background: c.dot }} />
                  <div className="bd__list">
                    {i === 0 && (
                      <div className={cls("bd-slot", nina && "is-open")}>
                        <Card l={ninaLead} className={cls("bd-drop", nina && "is-in")} />
                      </div>
                    )}
                    {i === 0 && NEW.map((l) => <Card key={l.name} l={l} />)}
                    {i === 1 && <div className={cls("bd-slot", !moved && "is-open")} />}
                    {i === 1 && replied.map((l) => <Card key={l.name} l={l} />)}
                    {i === 2 && <div className={cls("bd-slot", t >= 4 && "is-open", t === 4 && "is-target")} />}
                    {i === 2 && BOOKED.map((l) => <Card key={l.name} l={l} />)}
                    {i === 3 && WON.map((l) => <Card key={l.name} l={l} />)}
                  </div>
                </div>
              ),
            )}
          </div>
          <Card
            l={dana}
            className={cls("bd-dana", lifted && "is-lifted", booked && "is-booked")}
            style={{ left: g.x(show.indexOf(moved ? 2 : 1)), width: g.colW - 16 }}
          />
        </div>
      </Fit>
    </div>
  );
}
