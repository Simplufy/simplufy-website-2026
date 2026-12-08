"use client";

import { useEffect, useState } from "react";
import { cls, Fit, useLoop } from "./motion";

/** Demo pipeline: Dana's card moves from Replied to Booked, then a new lead lands in New. Demo data, not a client. */

type Src = "G" | "f" | "W" | "☎";
const SRC: Record<Src, { bg: string; label: string }> = {
  G: { bg: "#4285f4", label: "Search" },
  f: { bg: "#1877f2", label: "Meta" },
  W: { bg: "#16a34a", label: "Web" },
  "☎": { bg: "#0c0c0c", label: "Call" },
};

type Lead = { ini: string; c: string; name: string; job: string; src: Src; srcLabel?: string; st: string; tone: "r" | "o" | "g"; v?: string };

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
      <span className="bd-src">
        <i style={{ background: SRC[l.src].bg }}>{l.src}</i>
        {l.srcLabel ?? SRC[l.src].label}
      </span>
      <span className={`bd-st bd-st--${l.tone}`}>{l.st}</span>
    </div>
  </div>
);

const NEW: Lead[] = [
  { ini: "MT", c: "#7c5cff", name: "Marcus T.", job: "Roof leak · after storm", src: "G", st: "Texted 52s", tone: "r" },
  { ini: "PS", c: "#e0731a", name: "Priya S.", job: "Gutter replacement", src: "f", st: "Texted 41s", tone: "r" },
  { ini: "JK", c: "#0f9d8a", name: "Jordan K.", job: "Skylight repair", src: "☎", st: "Answered", tone: "r" },
];
const NINA: Lead = { ini: "NG", c: "#db2777", name: "Nina G.", job: "Hail damage check", src: "G", srcLabel: "LSA", st: "Texted 12s", tone: "r" };
const REPLIED: Lead[] = [
  { ini: "EM", c: "#d6336c", name: "Elena M.", job: "Full roof quote", src: "W", st: "Quote sent", tone: "o" },
  { ini: "RB", c: "#5b6b7a", name: "Rob B.", job: "Insurance claim help", src: "G", srcLabel: "LSA", st: "2 slots sent", tone: "o" },
];
const BOOKED: Lead[] = [
  { ini: "SW", c: "#2563eb", name: "Sam W.", job: "Inspection · Thu 9 AM", src: "G", srcLabel: "LSA", st: "Booked", tone: "g" },
  { ini: "LH", c: "#9333ea", name: "Lee H.", job: "Estimate · Fri 2 PM", src: "f", st: "Booked", tone: "g" },
];
const WON: Lead[] = [
  { ini: "AP", c: "#0b5630", name: "Ana P.", job: "Full roof replacement", src: "G", st: "Won", tone: "g", v: "$14,200" },
  { ini: "CB", c: "#b45309", name: "Chris B.", job: "Storm repair", src: "G", srcLabel: "LSA", st: "Won", tone: "g", v: "$3,850" },
];

// stage geometry: 672 x 415 with four columns, or 340 x 415 with Replied and Booked on phones
const PAD = 14;
const geo = (w: number, n: number) => {
  const colW = (w - PAD * 2 - 9 * (n - 1)) / n;
  return { colW, x: (i: number) => PAD + i * (colW + 9) + 8 };
};

export function BoardDemo() {
  const { ref, t, reset } = useLoop(9, { tick: 650, hold: 6 });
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
  const lifted = t === 2 || t === 3;
  const moved = t >= 3;
  const booked = t >= 4;
  const nina = t >= 7;

  const dana: Lead = booked
    ? { ini: "DR", c: "#fc0000", name: "Dana R.", job: "Storm damage inspection", src: "G", srcLabel: "LSA", st: "Thu 10 AM ✓", tone: "g" }
    : { ini: "DR", c: "#fc0000", name: "Dana R.", job: "Storm damage inspection", src: "G", srcLabel: "LSA", st: "Picking a time", tone: "o" };

  const cols = [
    { name: "New", dot: "#ff8f80", n: nina ? 4 : 3 },
    { name: "Replied", dot: "#ec2416", n: booked ? 2 : 3 },
    { name: "Booked", dot: "#1f9d5c", n: booked ? 5 : 4 },
    { name: "Won", dot: "#0b5630", n: 2 },
  ];

  return (
    <div ref={ref} className="bd-host" aria-label="Demo pipeline: a lead named Dana moves from Replied to Booked after picking Thursday at 10 AM.">
      <Fit w={W} h={415}>
        <div className={cls("bd", reset && "is-reset", narrow && "bd--narrow")} style={{ width: W, ["--cols" as string]: show.length }}>
          <div className="bd__top">
            <b>{narrow ? "Halyard Roofing" : "Halyard Roofing · this week"}</b>
            <div className="bd__sum">
              <span>
                Leads <b>{nina ? 15 : 14}</b>
              </span>
              {!narrow && (
                <span>
                  Avg reply <b>41s</b>
                </span>
              )}
              <span className={booked ? "is-up" : ""}>
                Booked <b>{booked ? 5 : 4}</b>
              </span>
            </div>
          </div>
          <div className="bd__cols">
            {cols.map((c, i) => !show.includes(i) ? null : (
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
                      <Card l={NINA} className={cls("bd-drop", nina && "is-in")} />
                    </div>
                  )}
                  {i === 0 && NEW.map((l) => <Card key={l.name} l={l} />)}
                  {i === 1 && <div className={cls("bd-slot", !booked && "is-open", moved && "is-ghost")} />}
                  {i === 1 && REPLIED.map((l) => <Card key={l.name} l={l} />)}
                  {i === 2 && <div className={cls("bd-slot", moved && "is-open", moved && !booked && "is-target")} />}
                  {i === 2 && BOOKED.map((l) => <Card key={l.name} l={l} />)}
                  {i === 3 && WON.map((l) => <Card key={l.name} l={l} />)}
                </div>
              </div>
            ))}
          </div>
          <Card l={dana} className={cls("bd-dana", lifted && "is-lifted", booked && "is-booked")} style={{ left: g.x(show.indexOf(moved ? 2 : 1)), width: g.colW - 16 }} />
          <div className={cls("bd-toast", t >= 4 && t <= 7 && "is-on")}>
            <i>✓</i>Dana R. booked · Thu 10:00 AM{narrow ? "" : " · 3 min after her form"}
          </div>
        </div>
      </Fit>
    </div>
  );
}
