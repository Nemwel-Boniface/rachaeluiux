"use client";

import { useEffect, useRef } from "react";
import { BITS, COLS, SPOTS } from "@/data/eventsi";

/**
 * Scattered notes that sort themselves into the four sections 1800ms after the board is mostly in view.
 * Same maths as the design. Two fixes: the 2×2 layout uses the CSS breakpoint (max-width:860px) instead of
 * the container width, and the board also tidies when 60% of the viewport is filled by it (landscape phones,
 * where 60% of a 760px board never fits on screen).
 */
export default function MessBoard() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mess = ref.current;
    if (!mess) return;
    const cols = Array.from(mess.querySelectorAll<HTMLDivElement>(".col"));
    const bits = Array.from(mess.querySelectorAll<HTMLDivElement>(".bit"));
    const mq = matchMedia("(max-width:860px)");
    let tidy = false;

    function lay() {
      const W = mess!.clientWidth,
        small = mq.matches,
        n = small ? 2 : 4,
        H = tidy && small ? 560 : mess!.clientHeight;
      cols.forEach((c, i) => {
        c.style.left = (i % n) * (100 / n) + "%";
        c.style.marginLeft = "10px";
        c.style.top = small ? (i < 2 ? "15px" : "calc(50% + 10px)") : "20px";
      });
      const seen = [0, 0, 0, 0];
      bits.forEach((b, i) => {
        let x: number,
          y: number,
          r = 0;
        if (tidy) {
          const c = BITS[i][1];
          x = ((c % n) * W) / n + 22;
          y = (small && c > 1 ? H / 2 + 10 : small ? 15 : 20) + 52 + seen[c]++ * 76;
        } else {
          x = (SPOTS[i][0] / 100) * (W - 190);
          y = (SPOTS[i][1] / 100) * (H - 80);
          r = SPOTS[i][2];
        }
        b.style.transform = `translate(${x}px,${y}px) rotate(${r}deg)`;
      });
    }

    // First layout without the slide-in, as in the design where it runs before the first paint.
    bits.forEach((b) => (b.style.transition = "none"));
    lay();
    void mess.offsetWidth;
    bits.forEach((b) => (b.style.transition = ""));

    let raf = 0;
    const relay = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          lay();
        });
    };
    let lastW = mess.clientWidth;
    const ro = new ResizeObserver(() => {
      // Height changes come from the tidy transition itself; only re-lay for width changes.
      if (mess.clientWidth !== lastW) {
        lastW = mess.clientWidth;
        relay();
      }
    });
    ro.observe(mess);
    addEventListener("resize", relay);
    mq.addEventListener("change", relay);

    let timer = 0;
    const steps = Array.from({ length: 21 }, (_, i) => i / 20);
    const io = new IntersectionObserver(
      (es, o) => {
        const e = es[es.length - 1];
        if (!e.isIntersecting) return;
        const enough =
          e.intersectionRatio >= 0.6 ||
          e.intersectionRect.height >= Math.min(0.6 * e.boundingClientRect.height, 0.6 * innerHeight);
        if (!enough) return;
        o.disconnect();
        timer = window.setTimeout(() => {
          tidy = true;
          mess.classList.add("tidy");
          lay();
        }, 1800);
      },
      { threshold: steps },
    );
    io.observe(mess);

    return () => {
      io.disconnect();
      ro.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      removeEventListener("resize", relay);
      mq.removeEventListener("change", relay);
    };
  }, []);

  return (
    <div className="mess" id="mess" ref={ref}>
      {COLS.map((c) => (
        <div className="col" key={c}>
          {c}
        </div>
      ))}
      {BITS.map((b) => (
        <div className="bit" key={b[0]}>
          {b[0]}
        </div>
      ))}
    </div>
  );
}
