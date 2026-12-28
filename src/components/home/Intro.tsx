"use client";

import { useEffect, useRef } from "react";

// Runs before paint, so the intro covers the page from the first frame. It is skipped for
// links straight to a section (a #hash in the URL). With reduced motion it still opens the
// site, but fades out instead of flying into the logo.
export const introScript =
  "if(!location.hash){var c=document.documentElement.classList;c.add('intro','hi');if(matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('calm')}";

// "Hello, I'm Rachael" on terracotta. The name then flies into the header logo.
export default function Intro() {
  const box = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const el = box.current;
    const nm = name.current;
    if (!root.classList.contains("intro") || !el || !nm) return;

    let done = false;
    const timers: number[] = [];
    const end = () => {
      el.classList.add("done");
      root.classList.remove("hi");
    };
    const fly = () => {
      if (done) return;
      done = true;
      if (root.classList.contains("calm")) {
        el.classList.add("fade");
        timers.push(window.setTimeout(end, 600));
        return;
      }
      const logo = document.querySelector("header .logo svg");
      nm.style.animation = "none";
      const a = nm.getBoundingClientRect();
      const b = logo?.getBoundingClientRect();
      el.classList.add("fly");
      if (b) {
        nm.style.transformOrigin = "50% 50%";
        nm.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${
          b.top + b.height / 2 - a.top - a.height / 2
        }px) scale(${b.width / a.width})`;
      }
      timers.push(window.setTimeout(() => root.classList.remove("hi"), 650));
      timers.push(window.setTimeout(end, 1000));
    };

    timers.push(window.setTimeout(fly, 1900));
    el.addEventListener("click", fly);
    return () => {
      timers.forEach(clearTimeout);
      el.removeEventListener("click", fly);
    };
  }, []);

  return (
    <div id="intro" ref={box} aria-hidden="true">
      <div id="curtain" />
      <p id="hello">
        <span className="gone">Hello,</span> <span className="gone">I&rsquo;m</span>{" "}
        <span id="nm" ref={name}>
          Rachael
        </span>
      </p>
    </div>
  );
}
