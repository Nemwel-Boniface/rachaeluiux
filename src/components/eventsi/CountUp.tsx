"use client";

import { useEffect, useRef } from "react";
import { isCalm } from "./calm";

const fmt = (v: number, pre: string, suf: string) => pre + v.toLocaleString("en-US") + suf;

/** Renders the final number on the server, then counts up from 0 over 1600ms (ease-out cubic) on load. */
export default function CountUp({ n, pre = "", suf = "" }: { n: number; pre?: string; suf?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const b = ref.current;
    if (!b || isCalm()) return;
    const t0 = performance.now();
    let raf = 0;
    const f = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600),
        v = Math.round(n * (1 - Math.pow(1 - p, 3)));
      b.textContent = fmt(v, pre, suf);
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => {
      cancelAnimationFrame(raf);
      b.textContent = fmt(n, pre, suf);
    };
  }, [n, pre, suf]);

  return <b ref={ref}>{fmt(n, pre, suf)}</b>;
}
