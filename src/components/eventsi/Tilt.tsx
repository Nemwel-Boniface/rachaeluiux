"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { isCalm } from "./calm";

/** The hero board tilts towards the pointer. Like the design, it keeps its last angle when the pointer leaves. */
export default function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = ref.current;
    const hero = board?.closest<HTMLElement>(".hero");
    if (!board || !hero) return;
    const calm = isCalm();
    let raf = 0;
    let cx = 0;
    let cy = 0;
    const apply = () => {
      raf = 0;
      const r = board.getBoundingClientRect(),
        x = (cx - r.left) / r.width - 0.5,
        y = (cy - r.top) / r.height - 0.5;
      board.style.setProperty("--ry", x * 18 + "deg");
      board.style.setProperty("--rx", -y * 14 + 6 + "deg");
    };
    const onMove = (e: PointerEvent) => {
      if (calm) return;
      cx = e.clientX;
      cy = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    hero.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="board" id="board" ref={ref}>
      {children}
    </div>
  );
}
