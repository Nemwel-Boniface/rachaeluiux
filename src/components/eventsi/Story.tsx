"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IMG, SHOT, STEPS } from "@/data/eventsi";
import { restartSwap } from "./restart";

/** Creating an event: the step nearest the middle of the screen is on, and the sticky stage shows its screen. */
export default function Story() {
  const [cur, setCur] = useState(0);
  const story = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLImageElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = story.current;
    if (!el) return;
    const st = Array.from(el.querySelectorAll<HTMLElement>(".step"));
    let raf = 0;
    const track = () => {
      raf = 0;
      const mid = innerHeight / 2;
      let best = 0,
        d = 1e9;
      st.forEach((e, i) => {
        const r = e.getBoundingClientRect(),
          v = Math.abs(r.top + r.height / 2 - mid);
        if (v < d) {
          d = v;
          best = i;
        }
      });
      setCur(best); // bails out when unchanged
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(track);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    track();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    restartSwap(stage.current);
  }, [cur]);

  return (
    <div className="story" ref={story}>
      <div className="steps">
        {STEPS.map((s, i) => (
          <article key={s.img} className={i === cur ? "step on" : "step"}>
            <span className="num">{s.num}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Image
              src={`${IMG}/${s.img}.png`}
              alt={s.alt}
              width={SHOT.width}
              height={SHOT.height}
              sizes="calc(100vw - 40px)"
            />
          </article>
        ))}
      </div>
      <div className="stage" aria-hidden="true">
        <Image
          ref={stage}
          src={`${IMG}/${STEPS[cur].img}.png`}
          alt=""
          width={SHOT.width}
          height={SHOT.height}
          sizes="(min-width:1200px) 720px, 62vw"
        />
      </div>
    </div>
  );
}
