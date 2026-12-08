"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cls } from "./motion";

/**
 * "We answer every lead in seconds": plays one conversation per channel, then moves to the next.
 * The customer writes in on the left; the business (its Simplufy AI assistant) replies on the right.
 * Businesses and people are demo accounts.
 */

type Msg =
  | { k: "in"; text: string }
  | { k: "call"; text: string }
  | { k: "mail"; subject: string; text: string }
  | { k: "out"; text: string; stamp: string; slots?: string[]; pick?: number }
  | { k: "sys"; text: string };

type Convo = { key: string; color: string; head: string; meta: string; who: string; ini: string; svg: ReactNode; msgs: Msg[] };

const CONVOS: Convo[] = [
  {
    key: "Text",
    color: "#0c0c0c",
    head: "Text · Brightwake Detail",
    meta: "(727) 555-0142",
    who: "Marcus T.",
    ini: "MT",
    svg: <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4A2 2 0 0 1 4 14z" />,
    msgs: [
      { k: "in", text: "Hi, do you do ceramic coating on a Model Y? How much?" },
      { k: "out", text: "Yes! Most Model Ys land in our 5-year package. We check your paint first and give an exact price. Thursday or Friday?", stamp: "Replied in 41 sec", slots: ["Thu 10 AM", "Fri 2 PM"], pick: 0 },
      { k: "in", text: "Thursday 10 works 👍" },
      { k: "sys", text: "Booked · Thu 10:00 AM · added to the calendar" },
    ],
  },
  {
    key: "Missed call",
    color: "#b00000",
    head: "Missed call · Halyard Roofing",
    meta: "9:58 PM",
    who: "Dana R.",
    ini: "DR",
    svg: <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />,
    msgs: [
      { k: "call", text: "Missed call from (813) 555-0187" },
      { k: "out", text: "Sorry we missed you, this is Halyard Roofing. Is this about a repair or a new roof? We can get you on the schedule right here.", stamp: "Texted in 4 sec" },
      { k: "in", text: "Repair. Leak over the garage after the storm. Friday?" },
      { k: "out", text: "Friday works. Which time?", stamp: "Replied in 9 sec", slots: ["Fri 9 AM", "Fri 1 PM"], pick: 0 },
      { k: "sys", text: "Inspection booked · Fri 9:00 AM · crew notified" },
    ],
  },
  {
    key: "Email",
    color: "#6e0000",
    head: "Email · Northpoint Owners Coaching",
    meta: "Form reply",
    who: "Chris B.",
    ini: "CB",
    svg: <path d="M3.5 6.5A2.5 2.5 0 0 1 6 4h12a2.5 2.5 0 0 1 2.5 2.5v11A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5zM4 7l8 6 8-6" />,
    msgs: [
      { k: "mail", subject: "12-week program application", text: "Just applied for the 12-week program. What happens next?" },
      { k: "out", text: "Thanks, Chris. Next is a 20-minute fit call with a coach. Pick a time below and you'll get a reminder the day before.", stamp: "Replied in 2 min", slots: ["Tue 4 PM", "Wed 11 AM"], pick: 0 },
      { k: "sys", text: "Fit call booked · Tue 4:00 PM · reminder scheduled" },
    ],
  },
  {
    key: "Web chat",
    color: "#d90000",
    head: "Web chat · Lumen Skin Studio",
    meta: "lumenskinstudio.com",
    who: "Priya S.",
    ini: "PS",
    svg: <path d="M12 3a9 9 0 0 1 0 18H4l2-3A9 9 0 0 1 12 3zM8 11h.01M12 11h.01M16 11h.01" />,
    msgs: [
      { k: "in", text: "Is there a consult fee for Botox?" },
      { k: "out", text: "No fee for the consult. You'll meet a nurse injector who walks through areas and pricing. We have openings this Wednesday evening.", stamp: "Replied in 9 sec", slots: ["Wed 6 PM", "Wed 7:30 PM"], pick: 0 },
      { k: "in", text: "6 works!" },
      { k: "sys", text: "Consult booked · Wed 6:00 PM" },
    ],
  },
];

const TICK = 500;
// each message needs this many ticks before the next; replies show "typing" first
const cost = (m: Msg) => (m.k === "out" ? 5 : m.k === "sys" ? 3 : 3);
const lengthOf = (c: Convo) => c.msgs.reduce((a, m) => a + cost(m), 1) + 7; // + hold on the booked state

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

const Icon = ({ c }: { c: Convo }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {c.svg}
  </svg>
);

export function ChatDemo({ intro }: { intro: ReactNode }) {
  const [idx, setIdx] = useState(0);
  const [t, setT] = useState(0);
  const { ref, inView } = useInView<HTMLDivElement>();
  const c = CONVOS[idx];
  const total = lengthOf(c);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = window.setTimeout(() => setT(total - 1), 0);
      return () => window.clearTimeout(r);
    }
    if (!inView) return;
    const id = window.setInterval(() => setT((x) => x + 1), TICK);
    return () => window.clearInterval(id);
  }, [inView, total]);

  // after the hold on the booked state, move to the next channel
  useEffect(() => {
    if (t < total) return;
    const r = window.setTimeout(() => {
      setIdx((i) => (i + 1) % CONVOS.length);
      setT(0);
    }, 0);
    return () => window.clearTimeout(r);
  }, [t, total]);

  const pick = (i: number) => {
    setIdx(i);
    setT(0);
  };

  // which messages are visible, and whether the business is typing
  let at = 1;
  const shown: { m: Msg; picked: boolean }[] = [];
  let typing = false;
  c.msgs.forEach((m) => {
    const start = at;
    const appear = m.k === "out" ? start + 2 : start;
    if (m.k === "out" && t >= start && t < appear) typing = true;
    if (t >= appear) shown.push({ m, picked: false });
    at += cost(m);
  });
  // a slot counts as picked once the next message (the customer's answer or the booking) is shown
  shown.forEach((s, i) => {
    if (s.m.k === "out" && s.m.slots && shown[i + 1]) s.picked = true;
  });
  const done = shown.some((s) => s.m.k === "sys");

  return (
    <div className="container chan__grid">
      <div>
        {intro}
        <div className="chn" role="tablist" aria-label="Lead channels">
          {CONVOS.map((ch, i) => (
            <button key={ch.key} type="button" role="tab" aria-selected={i === idx} className={i === idx ? "on" : ""} onClick={() => pick(i)}>
              <span className="chn__ic" style={{ background: ch.color }}>
                <Icon c={ch} />
              </span>
              {ch.key}
              {i === idx && <span className="chn__prog" style={{ width: `${Math.min(t / (total - 1), 1) * 100}%` }} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
      <div ref={ref} className="chat reveal-up" role="tabpanel" aria-live="polite">
        <div className="chat__bar" aria-hidden="true">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="window__url">inbox.simplufy.com</span>
          <span className="window__live">
            <i /> <span>Live</span>
          </span>
        </div>
        <div className="chat__screen">
          <div className="chat__h">
            <i style={{ background: c.color }}>
              <Icon c={c} />
            </i>
            {c.head}
            <span>{c.meta}</span>
          </div>
          <div className="cd__body" key={idx}>
            {shown.map(({ m, picked }, i) => {
              if (m.k === "sys")
                return (
                  <div key={i} className="cd-sys m-in">
                    <i>✓</i>
                    {m.text}
                  </div>
                );
              if (m.k === "out")
                return (
                  <div key={i} className="cd-row cd-row--out m-in">
                    <div className="cd-out">
                      <b>AI assistant for {c.head.split("· ")[1]}</b>
                      {m.text}
                      {m.slots && (
                        <span className="cd-slots">
                          {m.slots.map((s, k) => (
                            <span key={s} className={cls(picked && k === m.pick && "is-pick", picked && k !== m.pick && "is-dim")}>
                              {s}
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                    <small className="cd-stamp">{m.stamp}</small>
                  </div>
                );
              return (
                <div key={i} className="cd-row cd-row--in m-in">
                  <span className="cd-av">{c.ini}</span>
                  {m.k === "call" ? (
                    <div className="cd-call">
                      <i>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2zM15 3l6 6M21 3l-6 6" />
                        </svg>
                      </i>
                      <div>
                        <b>{m.text}</b>
                        <small>{c.meta} · no voicemail</small>
                      </div>
                    </div>
                  ) : m.k === "mail" ? (
                    <div className="cd-in cd-in--mail">
                      <small>
                        {c.who} · <b>{m.subject}</b>
                      </small>
                      {m.text}
                    </div>
                  ) : (
                    <div className="cd-in">
                      <small>{c.who}</small>
                      {m.text}
                    </div>
                  )}
                </div>
              );
            })}
            {typing && (
              <div className="cd-row cd-row--out m-in">
                <div className="cd-out cd-out--typing">
                  <span className="cd-typing">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
              </div>
            )}
            {!shown.length && !typing && (
              <div className="cd-wait">
                <span className="cd-pulse" />
                Waiting for the next lead
              </div>
            )}
          </div>
          <div className={cls("cd-foot", done && "is-done")}>{done ? "Booked without anyone on your team picking up the phone" : "Answering for your business, day or night"}</div>
        </div>
      </div>
    </div>
  );
}
