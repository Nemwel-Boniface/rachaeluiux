"use client";

import { useEffect, useRef } from "react";
import { EMAIL } from "@/data/contact";

// Page-wide behaviour: sections rise in as they arrive, and email links also copy the address.
export default function HomeEffects() {
  const msg = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Only for parts that start below the fold, so nothing on the first screen jumps.
    let io: IntersectionObserver | undefined;
    if (!calm) {
      const rise = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            rise.unobserve(e.target);
            e.target.classList.add("rv");
            e.target.addEventListener("animationend", () => e.target.classList.remove("rv"), { once: true });
          }),
        { rootMargin: "0px 0px -8% 0px" }
      );
      document.querySelectorAll("#work h2,.proj,#expertise h2,.cta .wrap").forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) rise.observe(el);
      });
      io = rise;
    }

    let timer = 0;
    const say = (text: string) => {
      const m = msg.current;
      if (!m) return;
      m.textContent = text;
      m.hidden = false;
      clearTimeout(timer);
      timer = window.setTimeout(() => (m.hidden = true), 4000);
    };
    const copy = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.("[data-mail]")) return;
      navigator.clipboard?.writeText(EMAIL).then(
        () => say("Email address copied"),
        () => {}
      );
    };
    document.addEventListener("click", copy);

    return () => {
      io?.disconnect();
      clearTimeout(timer);
      document.removeEventListener("click", copy);
    };
  }, []);

  return <div id="msg" role="status" hidden ref={msg} />;
}
