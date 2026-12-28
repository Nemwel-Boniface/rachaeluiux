"use client";

import { useState } from "react";
import { SWATCHES } from "@/data/eventsi";

/** Colour swatches: the chosen one widens (flex 1 → 3.4). Lime starts open. */
export default function Swatches() {
  const [cur, setCur] = useState(1);
  return (
    <div className="sws" id="sws">
      {SWATCHES.map((c, i) => {
        const sel = () => setCur(i);
        return (
          <button
            key={c[0]}
            type="button"
            className={i === cur ? "sw on" : "sw"}
            aria-pressed={i === cur}
            style={{ background: c[1], color: c[3] ? "#f8faf6" : "#202423" }}
            onClick={sel}
            onMouseEnter={sel}
            onFocus={sel}
          >
            <strong>{c[0]}</strong>
            <span>{c[1]}</span>
            <p>{c[2]}</p>
          </button>
        );
      })}
    </div>
  );
}
