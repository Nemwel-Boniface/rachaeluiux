"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { focusCards, focusHeading } from "@/data/focus";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export default function Focus() {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stackRef.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".fc"));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Cards arrive once, when 35% of them is in view.
    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            cio.unobserve(e.target);
          }
        }),
      { threshold: 0.35 },
    );
    cards.forEach((c) => cio.observe(c));

    if (calm) {
      cards.forEach((c) => (c.style.scale = ""));
      return () => cio.disconnect();
    }

    // Each card shrinks a little for every card sliding over it.
    const stack = () => {
      const tops = cards.map((c) => c.getBoundingClientRect().top);
      cards.forEach((c, i) => {
        let depth = 0;
        for (let j = i + 1; j < cards.length; j++)
          depth += clamp01(1 - (tops[j] - tops[i]) / c.offsetHeight);
        c.style.scale = String(1 - depth * 0.025);
      });
    };

    let frame = 0;
    const onMove = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        stack();
      });
    };

    stack();
    addEventListener("scroll", onMove, { passive: true });
    addEventListener("resize", onMove);
    return () => {
      cio.disconnect();
      removeEventListener("scroll", onMove);
      removeEventListener("resize", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="expertise">
      <div className="wrap">
        <h2>{focusHeading}</h2>
        <div className="stack" ref={stackRef}>
          {focusCards.map((card, i) => (
            <article className="fc" key={card.title} style={{ "--n": i } as CSSProperties}>
              <div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
              <div className="art" aria-hidden="true">
                {card.art.map((a, k) => (
                  <b
                    key={k}
                    className={a.cls || undefined}
                    style={
                      {
                        "--x": a.x,
                        "--y": a.y,
                        "--w": a.w,
                        "--h": a.h,
                        "--t": a.t,
                        "--from": a.from,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
