"use client";

import { useEffect, useState } from "react";

/**
 * Hero demo: one lead, start to booked, in about twelve seconds.
 * Left: the text thread with the lead. Right: the step tracker and the week's calendar.
 * Halyard Roofing and Dana R. are a demo account, not a client.
 */

const LAST = 11; // final frame, then hold and loop
const HOLD = 4; // ticks to hold the booked state
const TICK = 1000;

const STEPS = [
  { t: "Search", s: "“roof repair near me” · Google LSA", at: 1 },
  { t: "Landing page", s: "Storm damage repair · 1m 42s", at: 2 },
  { t: "Form submitted", s: "Free inspection · 9:41 PM", at: 3 },
  { t: "Texted back", s: "38 sec after the form", at: 5 },
  { t: "Booked", s: "Thu 10:00 AM · on the calendar", at: 7 },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
// [day, start row, rows, label] on an 8 AM to 4 PM grid, two rows per hour
const BUSY: [number, number, number, string][] = [
  [0, 1, 2, "Gutter quote"],
  [0, 8, 3, "Re-roof"],
  [1, 3, 2, "Inspection"],
  [2, 0, 2, "Inspection"],
  [2, 9, 4, "Re-roof"],
  [3, 10, 2, "Leak repair"],
  [4, 2, 3, "Inspection"],
  [4, 9, 2, "Estimate"],
];

const Svg = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CHECK = "M5 12.5l4.2 4.2L19 7";

const Dots = () => (
  <span className="hl-typing" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
);

export function HeroLive() {
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = window.setTimeout(() => setT(LAST), 0);
      return () => window.clearTimeout(r);
    }
    let n = 0;
    const id = window.setInterval(() => {
      n = n >= LAST + HOLD ? 0 : n + 1;
      setT(n === LAST + HOLD ? LAST + 1 : Math.min(n, LAST));
    }, TICK);
    return () => window.clearInterval(id);
  }, []);

  const f = Math.min(t, LAST); // frame shown
  const resetting = t > LAST;
  const booked = f >= 10;
  const clock = f < 3 ? "0:00" : f === 3 ? "0:12" : f === 4 ? "0:27" : "0:38";
  const stepState = (at: number, next?: number) => (f >= (next ?? at + 1) ? "done" : f >= at ? "run" : "idle");

  return (
    <div className={`hl${resetting ? " is-reset" : ""}${booked ? " is-booked" : ""}`} role="img" aria-label="Demo: a roofing lead fills out a form at 9:41 PM, gets a text back in 38 seconds and books an inspection for Thursday at 10 AM.">
      {/* header */}
      <div className="hl__head">
        <div className="hl__who">
          <b>Halyard Roofing</b>
          <span>Lead flow</span>
        </div>
        <div className="hl__stats">
          <div>
            <small>New leads today</small>
            <b>{f >= 3 ? 7 : 6}</b>
          </div>
          <div>
            <small>Avg first reply</small>
            <b>41 sec</b>
          </div>
          <div className={booked ? "is-up" : ""}>
            <small>Booked this month</small>
            <b>{booked ? 38 : 37}</b>
          </div>
        </div>
      </div>

      <div className="hl__body">
        {/* thread */}
        <div className="hl__thread">
          <div className="hl__contact">
            <span className="hl__avatar">DR</span>
            <div>
              <b>Dana R.</b>
              <small>Google LSA · Storm damage</small>
            </div>
            <span className={`hl__timer${f >= 5 ? " is-done" : f >= 3 ? " is-run" : ""}`}>
              <i /> {f >= 5 ? `Replied in ${clock}` : f >= 3 ? `Replying ${clock}` : "Waiting"}
            </span>
          </div>

          <div className="hl__msgs">
            {f < 3 && (
              <div className="hl__empty">
                <span className="hl__pulse" />
                Watching forms, calls and missed calls
              </div>
            )}
            {f >= 3 && (
              <div className="hl-form m-in">
                <small>New lead · Free inspection form · 9:41 PM</small>
                <b>“Storm took some shingles off. Can someone look this week?”</b>
              </div>
            )}
            {f === 4 && (
              <div className="hl-msg hl-msg--out m-in">
                <Dots />
              </div>
            )}
            {f >= 5 && (
              <div className="hl-msg hl-msg--out m-in">
                Hi Dana, this is Halyard Roofing. Sorry about the storm. We can do a free inspection this week, want a time?
              </div>
            )}
            {f === 6 && (
              <div className="hl-msg hl-msg--in m-in">
                <Dots />
              </div>
            )}
            {f >= 7 && <div className="hl-msg hl-msg--in m-in">Yes please! Thursday is best.</div>}
            {f >= 8 && (
              <div className="hl-msg hl-msg--out m-in">
                Thursday works. Pick one:
                <span className="hl-slots">
                  <span className={f >= 9 ? "is-pick" : ""}>Thu 10:00 AM</span>
                  <span className={f >= 9 ? "is-dim" : ""}>Thu 2:30 PM</span>
                </span>
              </div>
            )}
            {f >= 10 && (
              <div className="hl-booked m-in">
                <span className="hl-booked__ico">
                  <Svg d={CHECK} />
                </span>
                <div>
                  <b>Inspection booked · Thu 10:00 AM</b>
                  <small>Calendar, pipeline and owner text updated</small>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* right column */}
        <div className="hl__side">
          <ol className="hl-steps">
            {STEPS.map((s, i) => {
              const st = stepState(s.at, STEPS[i + 1]?.at);
              const state = i === STEPS.length - 1 && booked ? "done" : st;
              return (
                <li key={s.t} className={`is-${state}`}>
                  <span className="hl-steps__dot">{state === "done" ? <Svg d={CHECK} /> : i + 1}</span>
                  <div>
                    <b>{s.t}</b>
                    <small>{s.s}</small>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="hl-cal">
            <div className="hl-cal__head">
              <b>This week</b>
              <small>Inspections</small>
            </div>
            <div className="hl-cal__grid">
              {DAYS.map((d, di) => (
                <div key={d} className={`hl-cal__day${di === 3 ? " is-thu" : ""}`}>
                  <span className="hl-cal__dn">{d}</span>
                  <div className="hl-cal__col">
                    {BUSY.filter((b) => b[0] === di).map((b) => (
                      <span key={b[1]} className="hl-ev" style={{ top: `${(b[1] / 16) * 100}%`, height: `${(b[2] / 16) * 100}%` }} />
                    ))}
                    {di === 3 && (
                      <span className={`hl-ev hl-ev--new${f >= 9 ? " is-hold" : ""}${booked ? " is-on" : ""}`} style={{ top: `${(4 / 16) * 100}%`, height: `${(3 / 16) * 100}%` }}>
                        <b>10:00</b>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
