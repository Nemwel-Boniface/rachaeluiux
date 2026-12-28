"use client";

import { useEffect, useRef } from "react";
import Logo from "@/components/Logo";
import { EMAIL, LINKEDIN, BEHANCE, CALENDLY } from "@/data/contact";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Sticky header, and the full-screen menu that replaces the links at 700px and below.
export default function Header() {
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const shutButton = useRef<HTMLButtonElement>(null);

  // The active link is the last section whose top has passed 45% of the screen.
  useEffect(() => {
    const links = [...(nav.current?.querySelectorAll("a") ?? [])];
    let frame = 0;
    const track = () => {
      frame = 0;
      let current: Element | undefined;
      links.forEach((a) => {
        const target = document.querySelector(a.getAttribute("href")!);
        if (target && target.getBoundingClientRect().top < innerHeight * 0.45) current = a;
      });
      links.forEach((a) => a.classList.toggle("on", a === current));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(track);
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    track();
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The dialog's native autofocus puts focus on the close button when it opens. React's autoFocus
  // prop focuses on mount instead, so the attribute is set by hand.
  useEffect(() => {
    shutButton.current?.setAttribute("autofocus", "");
  }, []);

  // Close the menu if the window grows past the phone layout while it is open.
  useEffect(() => {
    const wide = matchMedia("(min-width:701px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches && menu.current?.open) shut();
    };
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const open = () => {
    const m = menu.current;
    if (!m) return;
    m.showModal();
    m.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
  };

  function shut() {
    menu.current?.close();
    document.documentElement.style.overflow = "";
  }

  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    shut();
    document
      .querySelector(e.currentTarget.getAttribute("href")!)
      ?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" });
  };

  const unlock = () => {
    document.documentElement.style.overflow = "";
  };

  return (
    <>
      <header>
        <div className="wrap">
          <a className="logo" href="#top" aria-label="Rachael, back to top">
            <Logo />
          </a>
          <nav aria-label="Main" ref={nav}>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <button
            id="burger"
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-controls="menu"
            onClick={open}
          >
            <i />
            <i />
          </button>
        </div>
      </header>
      <dialog id="menu" aria-label="Menu" ref={menu} onCancel={unlock} onClose={unlock}>
        <div className="in">
          <div className="top">
            <a className="name" href="#top" aria-label="Rachael, back to top" onClick={go}>
              <Logo />
            </a>
            <button id="shut" type="button" aria-label="Close menu" ref={shutButton} onClick={shut} />
          </div>
          <p className="cap">Menu</p>
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={go}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="talk" href={CALENDLY} target="_blank" rel="noopener">
            Let&rsquo;s Talk
          </a>
          <div className="touch">
            <p className="cap">Get in touch</p>
            <a data-mail href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <p>
              <a href={LINKEDIN} target="_blank" rel="noopener">
                LinkedIn
              </a>
              <a href={BEHANCE} target="_blank" rel="noopener">
                Behance
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
