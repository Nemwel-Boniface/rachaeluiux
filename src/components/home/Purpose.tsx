"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  A,
  ACCENT_BLOCK,
  ACCENT_COLOUR,
  AUTO_MS,
  C,
  STAGES,
  VIEW_THRESHOLD,
  boardLabel,
  purposeHeading,
  purposeLede,
  purposeSteps,
} from "@/data/purpose";

// useLayoutEffect warns during server rendering; fall back to useEffect there.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Stage A, rendered on the server so hydration causes no layout jump. */
const startStyle = (i: number): CSSProperties => {
  const [x, y, w, h, r] = A[i];
  return {
    "--c": C[i],
    left: `${x}%`,
    top: `${y}%`,
    width: `${w}%`,
    height: `${h}%`,
    rotate: `${r}deg`,
  } as CSSProperties;
};

export default function Purpose() {
  const whyRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  /** Set once the effects run; steps call it to pick a stage. */
  const pickRef = useRef<(i: number) => void>(() => {});

  useIsoLayoutEffect(() => {
    const why = whyRef.current;
    const board = boardRef.current;
    const list = stepsRef.current;
    if (!why || !board || !list) return;

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bl = Array.from(board.children) as HTMLElement[];
    const steps = Array.from(list.children) as HTMLElement[];

    // The server already rendered stage 0.
    let stage = 0;
    const setStage = (s: number) => {
      if (s === stage) return;
      stage = s;
      const P = STAGES[s];
      bl.forEach((b, i) => {
        const [x, y, w, h, r] = P[i];
        Object.assign(b.style, {
          left: `${x}%`,
          top: `${y}%`,
          width: `${w}%`,
          height: `${h}%`,
          rotate: `${r}deg`,
          background: s === 2 && i === ACCENT_BLOCK ? ACCENT_COLOUR : "",
        });
      });
      steps.forEach((l, i) => {
        l.classList.toggle("on", i === s);
        if (!calm) l.setAttribute("aria-pressed", String(i === s));
      });
    };

    if (calm) {
      // Show the finished screen and every step; nothing to pick.
      why.classList.add("still");
      steps.forEach((l) => {
        l.removeAttribute("role");
        l.removeAttribute("tabindex");
        l.removeAttribute("aria-pressed");
      });
      setStage(2);
      return () => why.classList.remove("still");
    }

    let auto: ReturnType<typeof setInterval> | undefined;
    let inView = false;
    let picked = false;

    const purposeSync = () => {
      clearInterval(auto);
      if (!inView || picked) return;
      auto = setInterval(() => setStage((stage + 1) % 3), AUTO_MS);
    };

    const io = new IntersectionObserver(
      (es) => {
        const v = es[0].isIntersecting;
        if (v === inView) return;
        inView = v;
        if (!v) {
          picked = false;
          setStage(0);
        }
        purposeSync();
      },
      { threshold: VIEW_THRESHOLD },
    );
    io.observe(board);

    pickRef.current = (i: number) => {
      picked = true;
      purposeSync();
      setStage(i);
    };

    return () => {
      clearInterval(auto);
      io.disconnect();
      pickRef.current = () => {};
    };
  }, []);

  const onKeyDown = (i: number) => (e: KeyboardEvent<HTMLLIElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      if (e.key === " ") e.preventDefault();
      pickRef.current(i);
    }
  };

  return (
    <section className="why" id="about" ref={whyRef}>
      <div className="wrap pin">
        <div>
          <h2>{purposeHeading}</h2>
          <p className="lede">{purposeLede}</p>
          <ol className="steps" ref={stepsRef}>
            {purposeSteps.map((step, i) => (
              <li
                key={step.title}
                className={i === 0 ? "on" : undefined}
                role="button"
                tabIndex={0}
                aria-pressed={i === 0}
                onClick={() => pickRef.current(i)}
                onKeyDown={onKeyDown(i)}
              >
                <b>{step.title}</b>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="board" id="board" role="img" aria-label={boardLabel} ref={boardRef}>
          {C.map((_, i) => (
            <i key={i} style={startStyle(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
