"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { IMG, PICKER, SHOT } from "@/data/eventsi";
import { restartSwap } from "./restart";

/** Four sections: hovering, focusing or clicking one shows its screen. Starts on Dashboard. */
export default function Picker() {
  const [cur, setCur] = useState(0);
  const view = useRef<HTMLImageElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    restartSwap(view.current);
  }, [cur]);

  return (
    <div className="pick">
      <div id="opts">
        {PICKER.map((p, i) => {
          const sel = () => setCur(i);
          return (
            <button
              key={p[0]}
              type="button"
              className={i === cur ? "opt on" : "opt"}
              aria-pressed={i === cur}
              onClick={sel}
              onMouseEnter={sel}
              onFocus={sel}
            >
              <b>{p[0]}</b>
              <span>{p[1]}</span>
            </button>
          );
        })}
      </div>
      <Image
        ref={view}
        className="view swap"
        id="view"
        src={`${IMG}/${PICKER[cur][2]}.png`}
        alt={PICKER[cur][0] + " screen"}
        width={SHOT.width}
        height={SHOT.height}
        sizes="(max-width:860px) calc(100vw - 40px), (min-width:1200px) 720px, 62vw"
      />
    </div>
  );
}
