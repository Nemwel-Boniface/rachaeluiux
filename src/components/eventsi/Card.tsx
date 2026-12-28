"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** Bento card with a glow that follows the pointer (--mx / --my). The hover lift is CSS. */
export default function Card({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const c = ref.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  };
  return (
    <div ref={ref} className={className ? `card ${className}` : "card"} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}
