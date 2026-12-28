import Image from "next/image";
import type { CSSProperties } from "react";
import { CALENDLY } from "@/data/contact";

const LINE = "Designing thoughtful digital experiences that";
const ACCENT = "solve real problems.";

// Each word is its own element so it can rise in turn (70ms apart, see home.css).
function words(text: string, start: number) {
  return text.split(" ").flatMap((word, n) => {
    const el = (
      <i key={n} style={{ "--i": start + n } as CSSProperties}>
        {word}
      </i>
    );
    return n === 0 ? [el] : [" ", el];
  });
}

export default function Hero() {
  const lineCount = LINE.split(" ").length;
  return (
    <div className="wrap hero" id="top">
      <div className="who">
        <div className="me">
          <Image src="/images/portrait.png" alt="Rachael Ngotho" width={280} height={373} sizes="88px" priority />
        </div>
        <p>
          <b>Rachael Ngotho</b>
          <span>Product Designer with 2+ years of experience</span>
        </p>
      </div>
      <h1>
        <span className="l1">{words(LINE, 0)}</span> <span className="t">{words(ACCENT, lineCount)}</span>
      </h1>
      <p className="lead">
        I help businesses turn complex ideas into intuitive products and services that are easy to use, easy to
        understand, and built with purpose.
      </p>
      <div className="acts">
        <a className="btn" href="#work">
          View My Work
        </a>
        <a className="go" href={CALENDLY} target="_blank" rel="noopener">
          Let&apos;s Talk
        </a>
      </div>
    </div>
  );
}
