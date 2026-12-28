/** One block in a focus card's artwork. Values are CSS strings, used as-is. */
export type FocusArtBlock = {
  /** Space-separated classes: o, soft, ink, tap, wait, spin. Empty for a plain block. */
  cls: string;
  x: string;
  y: string;
  w: string;
  h: string;
  /** Transition delay. */
  t: string;
  /** Transform the block arrives from. */
  from: string;
};

export type FocusCard = {
  title: string;
  body: string;
  art: FocusArtBlock[];
};

const b = (
  cls: string,
  x: string,
  y: string,
  w: string,
  h: string,
  t: string,
  from: string,
): FocusArtBlock => ({ cls, x, y, w, h, t, from });

export const focusHeading = "Areas of Focus";

export const focusCards: FocusCard[] = [
  {
    title: "Product Strategy",
    body: "Aligning business goals with user needs to create clear, actionable product direction.",
    art: [
      b("o soft", "22%", "8%", "56%", "74.6%", "0s", "scale(.4)"),
      b("o", "0%", "4%", "18%", "24%", "0.1s", "translate(-20px,-30px)"),
      b("o ink", "80%", "10%", "14%", "18.6%", "0.2s", "translate(30px,-20px)"),
      b("o", "76%", "72%", "20%", "26.6%", "0.3s", "translate(30px,30px)"),
      b("o ink", "42%", "36%", "16%", "21.3%", "0.5s", "scale(0)"),
    ],
  },
  {
    title: "UX Research",
    body: "Qualitative and quantitative methods to ground decisions in real user behavior.",
    art: [
      b("soft", "0%", "6%", "58%", "28%", "0s", "translate(-60px,0px)"),
      b("", "38%", "40%", "62%", "28%", "0.25s", "translate(60px,0px)"),
      b("ink", "6%", "74%", "46%", "24%", "0.5s", "translate(-60px,0px)"),
    ],
  },
  {
    title: "Product Design",
    body: "End-to-end UI/UX design process from wireframes to polished, production-ready interfaces.",
    art: [
      b("soft", "0%", "0%", "100%", "16%", "0s", "translate(0px,-30px)"),
      b("soft", "0%", "22%", "28%", "78%", "0.1s", "translate(-40px,0px)"),
      b("", "34%", "22%", "66%", "44%", "0.25s", "scale(.6)"),
      b("ink", "34%", "72%", "31%", "28%", "0.4s", "translate(0px,40px)"),
      b("soft", "69%", "72%", "31%", "28%", "0.5s", "translate(0px,40px)"),
    ],
  },
  {
    title: "Design Systems",
    body: "Scalable component libraries and token systems that accelerate teams.",
    art: [
      b("", "0%", "0%", "30%", "30%", "0.0s", "translate(-50px,-50px) rotate(0deg)"),
      b("soft", "35%", "0%", "30%", "30%", "0.1s", "translate(0px,-50px) rotate(30deg)"),
      b("", "70%", "0%", "30%", "30%", "0.2s", "translate(50px,-50px) rotate(60deg)"),
      b("soft", "0%", "35%", "30%", "30%", "0.1s", "translate(-50px,0px) rotate(-30deg)"),
      b("", "35%", "35%", "30%", "30%", "0.2s", "translate(0px,0px) rotate(0deg)"),
      b("soft", "70%", "35%", "30%", "30%", "0.3s", "translate(50px,0px) rotate(30deg)"),
      b("", "0%", "70%", "30%", "30%", "0.2s", "translate(-50px,50px) rotate(-60deg)"),
      b("soft", "35%", "70%", "30%", "30%", "0.3s", "translate(0px,50px) rotate(-30deg)"),
      b("", "70%", "70%", "30%", "30%", "0.4s", "translate(50px,50px) rotate(0deg)"),
    ],
  },
  {
    title: "Prototyping",
    body: "High-fidelity interactive prototypes that communicate intent and invite feedback.",
    art: [
      b("soft", "4%", "6%", "38%", "88%", "0s", "translate(-40px,0px)"),
      b("soft", "58%", "6%", "38%", "88%", "0.2s", "translate(40px,0px)"),
      b("ink", "10%", "74%", "26%", "11%", "0.3s", "translate(0px,20px)"),
      b("", "64%", "16%", "26%", "30%", "0.45s", "scale(.5)"),
      b("o tap ink", "22%", "70%", "14%", "18.6%", "0.6s", "scale(0)"),
    ],
  },
  {
    title: "AI Product Design",
    body: "Designing for AI-native products: transparent, trustworthy, and human-centered.",
    art: [
      b("spin", "0%", "0%", "30%", "40%", "0s", "scale(0)"),
      b("wait", "38%", "10%", "62%", "12%", "0.1s", "none"),
      b("wait soft", "38%", "30%", "50%", "12%", "0.3s", "none"),
      b("wait ink", "0%", "56%", "92%", "12%", "0.5s", "none"),
      b("wait soft", "0%", "76%", "70%", "12%", "0.7s", "none"),
    ],
  },
];
