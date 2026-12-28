"use client";

import { useEffect, useRef } from "react";
import { isCalm } from "./calm";

/** Letters that react to the pointer: weight 800 → 150 and a lift of up to 18px within 220px. */
export default function Kinetic({ text, as: Tag = "div" }: { text: string; as?: "h1" | "div" }) {
  const ref = useRef<HTMLHeadingElement & HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.closest<HTMLElement>(".hero,.type,.bye");
    if (!el || !host) return;
    const calm = isCalm();
    const L = Array.from(el.querySelectorAll<HTMLSpanElement>("span"));
    let raf = 0;
    let x = 0;
    const move = () => {
      raf = 0;
      L.forEach((s) => {
        const r = s.getBoundingClientRect(),
          d = Math.abs(x - (r.left + r.width / 2)),
          f = Math.max(0, 1 - d / 220);
        s.style.fontVariationSettings = `"wght" ${800 - 650 * f}`;
        s.style.transform = `translateY(${-18 * f}px)`;
      });
    };
    const onMove = (e: PointerEvent) => {
      if (calm) return;
      x = e.clientX;
      if (!raf) raf = requestAnimationFrame(move);
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      L.forEach((s) => (s.style.cssText = ""));
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <Tag ref={ref} className="kin" aria-label={text}>
      {Array.from(text).map((c, i) => (
        <span key={i} aria-hidden="true">
          {c === " " ? " " : c}
        </span>
      ))}
    </Tag>
  );
}
