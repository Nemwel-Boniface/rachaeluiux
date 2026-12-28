"use client";

import { useEffect, useRef } from "react";
import { CHAPTERS } from "@/data/eventsi";

/** Reading-progress bar and the fixed chapter nav. The active chapter is the last one whose top is above 40% of the screen. */
export default function Chrome() {
  const bar = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const links = Array.from(nav.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    const targets = links.map((a) => document.querySelector<HTMLElement>(a.getAttribute("href")!));
    let raf = 0;
    const track = () => {
      raf = 0;
      const h = document.documentElement;
      if (bar.current) bar.current.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight)})`;
      let cur = links[0];
      links.forEach((a, i) => {
        const t = targets[i];
        if (t && t.getBoundingClientRect().top < innerHeight * 0.4) cur = a;
      });
      links.forEach((a) => a.classList.toggle("on", a === cur));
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

  return (
    <>
      <div id="bar" ref={bar} />
      <nav aria-label="Chapters" ref={nav}>
        {CHAPTERS.map(([href, label], i) => (
          <a key={href} href={href} className={i === 0 ? "on" : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
