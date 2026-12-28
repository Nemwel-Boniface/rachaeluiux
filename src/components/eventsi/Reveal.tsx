"use client";

import { useEffect } from "react";

/** Entrance: blocks rise in once as they scroll into view; the class is removed when the animation ends. */
export default function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const t = e.target;
          t.classList.add("in");
          io.unobserve(t);
          t.addEventListener("animationend", () => t.classList.remove("in"), { once: true });
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".head,.bento .card,.sws,.zoom").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
