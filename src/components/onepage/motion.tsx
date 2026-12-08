"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Frame clock for a looping demo. Counts 0..last while the element is on screen,
 * holds the last frame, fades (reset) and starts over. Reduced motion shows the last frame.
 */
export function useLoop<T extends HTMLElement = HTMLDivElement>(last: number, { tick = 500, hold = 8 } = {}) {
  const ref = useRef<T>(null);
  const [t, setT] = useState(0);
  const [reset, setReset] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      const r = window.setTimeout(() => setT(last), 0);
      return () => window.clearTimeout(r);
    }
    let n = 0;
    let id = 0;
    const step = () => {
      n += 1;
      if (n <= last) setT(n);
      else if (n === last + hold) setReset(true);
      else if (n > last + hold) {
        n = 0;
        setReset(false);
        setT(0);
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !id) id = window.setInterval(step, tick);
        if (!e.isIntersecting && id) {
          window.clearInterval(id);
          id = 0;
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (id) window.clearInterval(id);
    };
  }, [last, tick, hold]);

  return { ref, t, reset };
}

/** Renders children on a fixed w x h stage, scaled to fit the parent box. */
export function Fit({ w, h, children, className = "" }: { w: number; h: number; children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setS(Math.min(r.width / w, r.height / h));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h]);

  return (
    <div ref={box} className={`mfit ${className}`}>
      {/* zoom (not transform: scale) so text is laid out at its real size and stays sharp */}
      <div className="mfit__stage" style={{ width: w, height: h, zoom: s || 0.001, opacity: s ? 1 : 0 }}>
        {children}
      </div>
    </div>
  );
}

/** cls("a", cond && "b") */
export const cls = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(" ");
