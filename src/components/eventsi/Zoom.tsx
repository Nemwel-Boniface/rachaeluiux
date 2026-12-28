"use client";

import Image from "next/image";
import { useState } from "react";
import { IMG, KEYS, SHOT } from "@/data/eventsi";

// Keeps the zoomed area inside the screen: t(v) = min(0, max(100 − 100z, 50 − v·z)) in %.
const lensTransform = (i: number) => {
  const [, , x, y, z] = KEYS[i];
  const t = (v: number) => Math.min(0, Math.max(100 - 100 * z, 50 - v * z));
  return `translate(${t(x)}%,${t(y)}%) scale(${z})`;
};

/** Dashboard zoom: each key moves the lens to one part of the screen. */
export default function Zoom() {
  const [cur, setCur] = useState(0);
  return (
    <div className="zoom">
      <div className="lens">
        <div id="lens" style={{ transform: lensTransform(cur) }}>
          {/* Unoptimized: at up to 2.8× zoom the lens needs the full 2800px original to stay sharp. */}
          <Image
            src={`${IMG}/dashboard.png`}
            alt="Event dashboard"
            width={SHOT.width}
            height={SHOT.height}
            unoptimized
          />
        </div>
      </div>
      <div className="keys" id="keys">
        {KEYS.map((k, i) => (
          <button
            key={k[0]}
            type="button"
            className={i === cur ? "key on" : "key"}
            aria-pressed={i === cur}
            onClick={() => setCur(i)}
          >
            <b>{k[0]}</b>
            <span>
              <i>{k[1]}</i>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
