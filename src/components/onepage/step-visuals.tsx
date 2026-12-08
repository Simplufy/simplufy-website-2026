"use client";

import { useId } from "react";
import { cls, Fit, useLoop } from "./motion";

/** Animated visuals for the five How it works cards. Halyard Roofing is a demo account; figures are illustrative. */

const W = 487;
const H = 486;

function Stage({ t, reset, children, label }: { t: number; reset: boolean; children: React.ReactNode; label: string }) {
  return (
    <Fit w={W} h={H}>
      <div className={cls("sv", reset && "is-reset")} data-t={t} role="img" aria-label={label}>
        {children}
      </div>
    </Fit>
  );
}

/* 01 Audit: a scan line sweeps the site and pins the leaks */
export function AuditVis() {
  const { ref, t, reset } = useLoop(9, { tick: 500, hold: 8 });
  const pins = [t >= 2, t >= 4, t >= 6];
  const found = pins.filter(Boolean).length;
  return (
    <div ref={ref} className="sv-host">
      <Stage t={t} reset={reset} label="Audit: a scan of the client's website finds three leaks: slow on mobile, no call button, and a 4 hour reply time.">
        <div className="sv-card au-site">
          <div className="au-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="au-hero">
            Halyard Roofing<small>Quality roofing since 1998</small>
          </div>
          <div className="au-ln" style={{ width: "70%" }} />
          <div className="au-ln" style={{ width: "50%" }} />
          <div className="au-boxes">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={cls("au-scan", t >= 1 && t <= 7 && "is-on")} style={{ top: 70 + Math.min(Math.max(t - 1, 0), 6) * 38 }} />
        <svg className="au-lines" width={W} height={H} aria-hidden="true">
          <path className={cls("au-lk", pins[1] && "is-on")} d="M300 160 C 330 170, 350 176, 372 182" />
          <path className={cls("au-lk", pins[2] && "is-on")} d="M210 286 C 260 300, 300 300, 336 290" />
        </svg>
        {[
          { x: 250, y: 88 },
          { x: 294, y: 154 },
          { x: 204, y: 280 },
        ].map((d, i) => (
          <span key={i} className={cls("au-dot", pins[i] && "is-on")} style={{ left: d.x, top: d.y }} />
        ))}
        <div className={cls("au-pin", pins[0] && "is-on")} style={{ left: 270, top: 80 }}>
          <i>1</i>Loads in 6.2s on mobile
        </div>
        <div className={cls("au-pin", pins[1] && "is-on")} style={{ left: 292, top: 166 }}>
          <i>2</i>No call button
        </div>
        <div className={cls("au-pin", pins[2] && "is-on")} style={{ left: 262, top: 276 }}>
          <i>3</i>Replies in 4h 12m
        </div>
        <div className="sv-card au-score">
          <div>
            <b>
              {found} {found === 1 ? "leak" : "leaks"} found
            </b>
            <small>{t >= 8 ? "Biggest: slow reply time" : "Scanning…"}</small>
          </div>
          <div className="au-meter">
            <i style={{ left: `${t >= 8 ? 78 : 4 + found * 18}%` }} />
          </div>
        </div>
      </Stage>
    </div>
  );
}

/* 02 Plan: the budget donut draws, then the target card rises */
const SPLIT = [
  { name: "Google Search", note: "roof repair, storm damage", v: "$1,500", pct: 50, c: "#c00000" },
  { name: "Local Services Ads", note: "pay per lead, Google screened", v: "$1,000", pct: 33.3, c: "#ff5a48" },
  { name: "Meta retargeting", note: "people who saw the page", v: "$500", pct: 16.7, c: "#ffb3a8" },
];
export function PlanVis() {
  const { ref, t, reset } = useLoop(6, { tick: 600, hold: 8 });
  return (
    <div ref={ref} className="sv-host">
      <Stage t={t} reset={reset} label="Plan: a $3,000 a month budget split across Google Search, Local Services Ads and Meta, with a $95 target cost per booked inspection.">
        <div className="sv-card pl-card">
          <div className="sv-ttl">
            Growth plan <span className="sv-pill sv-pill--r">$3,000/mo</span>
          </div>
          <div className="pl-row">
            <svg width="140" height="140" viewBox="0 0 42 42" aria-hidden="true">
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#f3efe9" strokeWidth="6" />
              {SPLIT.map((s, i) => {
                const on = t >= i + 1;
                const el = (
                  <circle
                    key={s.name}
                    className="pl-seg"
                    cx="21"
                    cy="21"
                    r="15.9"
                    fill="none"
                    stroke={s.c}
                    strokeWidth="6"
                    strokeDasharray={on ? `${s.pct - 0.6} ${100 - s.pct + 0.6}` : `0 100`}
                    strokeDashoffset={25 - SPLIT.slice(0, i).reduce((a, x) => a + x.pct, 0)}
                  />
                );
                return el;
              })}
              <text x="21" y="20.5" textAnchor="middle" fontWeight="600" fontSize="6">
                $3,000
              </text>
              <text x="21" y="26" textAnchor="middle" fontSize="2.6" fill="#9b9389" className="pl-mono">
                PER MONTH
              </text>
            </svg>
            <div className="pl-lg">
              {SPLIT.map((s, i) => (
                <div key={s.name} className={cls("pl-item", t >= i + 1 && "is-on")}>
                  <div>
                    <i style={{ background: s.c }} />
                    {s.name}
                    <em>{s.v}</em>
                  </div>
                  <small>{s.note}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={cls("sv-card pl-target", t >= 4 && "is-on")}>
          <div>
            <small>Target</small>
            <b>Cost per booked inspection</b>
          </div>
          <strong>${t >= 6 ? 95 : t >= 5 ? 72 : 40}</strong>
        </div>
      </Stage>
    </div>
  );
}

/* 03 Build: pages deal in and get stamped, then a lead runs through the wiring */
export function BuildVis() {
  const { ref, t, reset } = useLoop(11, { tick: 450, hold: 8 });
  const dot = t <= 6 ? 0 : Math.min(t - 6, 4); // 0 Form, 2 CRM, 4 Text
  return (
    <div ref={ref} className="sv-host">
      <Stage t={t} reset={reset} label="Build: three landing pages get built, and a form lead runs through the CRM to an instant text.">
        <div className={cls("sv-card bu-pg bu-pg--l", t >= 2 && "is-on")}>
          <div className="bu-h" style={{ background: "linear-gradient(135deg,#5a0a05,#c00000)" }}>
            Roof replacement in St. Pete
          </div>
          <div className="bu-b">
            <i style={{ width: "80%" }} />
            <i style={{ width: "60%" }} />
            <span />
          </div>
        </div>
        <div className={cls("sv-card bu-pg bu-pg--r", t >= 3 && "is-on")}>
          <div className="bu-h" style={{ background: "linear-gradient(135deg,#7a2a05,#e0731a)" }}>
            Gutter repair, same week
          </div>
          <div className="bu-b">
            <i style={{ width: "75%" }} />
            <i style={{ width: "55%" }} />
            <span />
          </div>
        </div>
        <div className={cls("sv-card bu-pg bu-pg--c", t >= 1 && "is-on")}>
          <div className="bu-h" style={{ background: "linear-gradient(135deg,#2a0505,#fc0000)" }}>
            Storm damage? Free inspection this week.
          </div>
          <div className="bu-b">
            <i style={{ width: "85%" }} />
            <i style={{ width: "65%" }} />
            <span />
          </div>
        </div>
        <span className={cls("bu-stamp", t >= 4 && "is-on")}>BUILT ✓</span>
        <div className={cls("sv-card bu-wire", t >= 5 && "is-on")}>
          <div className={cls("bu-node", dot >= 0 && t >= 6 && "is-on")}>
            <i style={{ background: "var(--acc-500)" }}>✎</i>Form<small>9:41 PM</small>
          </div>
          <div className={cls("bu-pipe", dot >= 1 && "is-on")} />
          <div className={cls("bu-node", dot >= 2 && "is-on")}>
            <i style={{ background: "var(--ink)" }}>◎</i>CRM<small>pipeline</small>
          </div>
          <div className={cls("bu-pipe", dot >= 3 && "is-on")} />
          <div className={cls("bu-node", dot >= 4 && "is-on")}>
            <i style={{ background: "#1f9d5c" }}>✉</i>Text<small>in 38s</small>
          </div>
          <span className={cls("bu-dot", t >= 6 && t <= 10 && "is-on")} style={{ left: `${8 + dot * 21}%` }} />
        </div>
      </Stage>
    </div>
  );
}

/* 04 Review: an edit applies, the checklist ticks, the cursor clicks Approve */
const CHECKS: [string, string][] = [
  ["Pages", "3"],
  ["Ads", "2"],
  ["Texts", "4"],
  ["Budget", "$3k"],
];
export function ReviewVis() {
  const { ref, t, reset } = useLoop(11, { tick: 500, hold: 8 });
  const edited = t >= 3;
  const ticks = Math.max(0, Math.min(t - 3, 4));
  const clicked = t >= 10;
  return (
    <div ref={ref} className="sv-host">
      <Stage t={t} reset={reset} label="Review: you edit a headline, check pages, ads, texts and budget, then click Approve and launch.">
        <div className="sv-card rv-prev">
          <div className="rv-h">{edited ? "Storm damage? Free same-week inspection." : "Storm damage? Free inspection this week."}</div>
          <i className="rv-l" style={{ width: "75%" }} />
          <i className="rv-l" style={{ width: "55%" }} />
          <i className="rv-l" style={{ width: "65%" }} />
          <i className="rv-l" style={{ width: "40%" }} />
        </div>
        <div className={cls("rv-cm", t >= 1 && "is-on")}>
          <span className="rv-pin">1</span>
          <div className="rv-bub">
            {edited ? (
              <>
                <s>Free inspection this week</s>
                <br />
                <b>Free same-week inspection ✓</b>
              </>
            ) : (
              <>
                <span>You</span>
                <br />
                Say “same-week” instead?
              </>
            )}
          </div>
        </div>
        <div className="sv-card rv-chk">
          <div className="sv-ttl">
            Ready to launch <span className="sv-pill sv-pill--o">You</span>
          </div>
          {CHECKS.map(([k, v], i) => (
            <div key={k} className={cls("rv-row", ticks > i && "is-on")}>
              <i>✓</i>
              {k}
              <em>{v}</em>
            </div>
          ))}
        </div>
        <div className={cls("rv-appr", ticks >= 4 && "is-ready", clicked && "is-done")}>
          {clicked ? "✓ Approved · launching" : "✓ Approve and launch"}
          <span className={cls("rv-ripple", clicked && "is-on")} />
        </div>
        <svg className={cls("rv-cursor", t >= 8 && "is-go", t === 9 && "is-press")} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 2l15 9-7 1.5L8.5 20z" fill="#0c0c0c" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </Stage>
    </div>
  );
}

/* 05 Launch: the 30-day chart draws and the checkpoints light up */
const CPS = [
  { d: "DAY 1", t: "Calls and forms tracked", at: 1, x: 4, y: 164 },
  { d: "DAY 7", t: "Cut 11 wasted search terms", at: 2, x: 100, y: 140 },
  { d: "DAY 14", t: "Raise LSA 20%? You approve", at: 3, x: 200, y: 104, ask: true },
  { d: "DAY 30", t: "Report in your inbox", at: 6, x: 390, y: 35 },
];
export function LaunchVis() {
  const { ref, t, reset } = useLoop(7, { tick: 600, hold: 8 });
  const prog = Math.min(t / 6, 1) * 100;
  const id = useId().replace(/:/g, "");
  return (
    <div ref={ref} className="sv-host">
      <Stage t={t} reset={reset} label="Launch and improve: over the first 30 days booked jobs rise and cost per booked job falls, with checkpoints on days 1, 7, 14 and 30.">
        <div className="sv-card la-chart">
          <div className="sv-ttl">
            First 30 days <span className="sv-pill sv-pill--g">● Live</span>
          </div>
          <div className="la-legend">
            <span>
              <i style={{ background: "#1f9d5c" }} />
              Booked jobs
            </span>
            <span>
              <i style={{ background: "#c00000", opacity: 0.6 }} />
              Cost per booked job
            </span>
          </div>
          <svg width="395" height="210" viewBox="0 0 395 210" aria-hidden="true">
            <defs>
              <linearGradient id={`${id}a`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#1f9d5c" stopOpacity=".28" />
                <stop offset="1" stopColor="#1f9d5c" stopOpacity="0" />
              </linearGradient>
              <clipPath id={`${id}c`}>
                <rect className="la-clip" x="0" y="0" height="210" width={(prog / 100) * 395 + 6} />
              </clipPath>
            </defs>
            <g stroke="#efe9e0">
              <line x1="0" y1="40" x2="395" y2="40" />
              <line x1="0" y1="95" x2="395" y2="95" />
              <line x1="0" y1="150" x2="395" y2="150" />
            </g>
            <g clipPath={`url(#${id}c)`}>
              <path d="M0 165 C 40 160, 70 150, 100 140 S 160 120, 200 104 S 270 80, 300 66 S 360 44, 395 34 L395 190 L0 190Z" fill={`url(#${id}a)`} />
              <path d="M0 165 C 40 160, 70 150, 100 140 S 160 120, 200 104 S 270 80, 300 66 S 360 44, 395 34" fill="none" stroke="#1f9d5c" strokeWidth="3" strokeLinecap="round" />
              <path d="M0 50 C 60 56, 100 70, 150 86 S 250 112, 300 122 S 360 132, 395 136" fill="none" stroke="#c00000" strokeWidth="2" strokeDasharray="5 5" opacity=".6" />
            </g>
            <g fontSize="10" fill="#9b9389" className="pl-mono">
              <text x="0" y="206">Day 1</text>
              <text x="88" y="206">Day 7</text>
              <text x="190" y="206">Day 14</text>
              <text x="355" y="206">Day 30</text>
            </g>
            {CPS.map((c) => (
              <circle
                key={c.d}
                className={cls("la-pt", t >= c.at && "is-on")}
                cx={c.x}
                cy={c.y}
                r="6"
                fill={c.at === 6 ? "#1f9d5c" : "#fff"}
                stroke={c.at === 6 ? "#fff" : c.ask ? "#ff8a3d" : "#1f9d5c"}
                strokeWidth="3"
              />
            ))}
          </svg>
        </div>
        <div className="la-cps">
          {CPS.map((c) => (
            <div key={c.d} className={cls("la-cp", c.ask && "la-cp--ask", t >= c.at && "is-on")}>
              <small>{c.d}</small>
              {c.t}
            </div>
          ))}
        </div>
      </Stage>
    </div>
  );
}
