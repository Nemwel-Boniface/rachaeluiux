"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { scrollToTop } from "@/components/ui/BackToTop";

const links = [
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const email = "rachelngotho9@gmail.com";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rachaelngotho/" },
  { label: "Behance", href: "https://www.behance.net/rachaelngotho" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll and handle focus and Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;

    const openButton = openButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      openButton?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section in the middle of the viewport.
  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = `#${entry.target.id}`;
          if (entry.isIntersecting) {
            setActive(id);
          } else {
            setActive((current) => (current === id ? "" : current));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Menu content waits for the circle reveal to get going, then follows in order.
  // On close everything leaves at once so the circle can shrink cleanly.
  const stagger = (step: number) => ({
    transitionDelay: menuOpen ? `${180 + step * 70}ms` : "0ms",
  });
  const reveal = menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0";

  const onLogoClick = (event: React.MouseEvent) => {
    event.preventDefault();
    setActive("");
    scrollToTop();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ease-smooth ${
          scrolled ? "shadow-[0_1px_0_rgba(26,26,26,0.06),0_8px_24px_-12px_rgba(26,26,26,0.18)]" : ""
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-8 h-[64px] md:h-[72px] flex items-center justify-between">
          {/* Logo — scrolls back to the top, with a hint once scrolled down */}
          <Link
            href="/"
            onClick={onLogoClick}
            aria-label={scrolled ? "Rachael, back to top" : "Rachael, home"}
            className="group relative text-ink text-lg md:text-xl font-bold tracking-tight"
          >
            Rachael
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 top-full mt-2 hidden items-center gap-1 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[12px] font-medium tracking-normal text-white opacity-0 -translate-y-1 transition-all duration-300 ease-smooth md:flex ${
                scrolled ? "group-hover:translate-y-0 group-hover:opacity-100" : ""
              }`}
            >
              ↑ Back to top
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-10">
            {links.map((link) => {
              const isActive = active === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative py-1 text-[15px] transition-colors duration-300 hover:text-black ${
                    isActive ? "text-black" : "text-ink-nav"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-terracotta transition-transform duration-300 ease-smooth ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <Link
            href="#contact"
            className="hidden md:inline-flex items-center justify-center bg-ink hover:bg-black text-white text-[15px] font-medium px-6 py-2.5 rounded-full transition-all duration-300 ease-smooth hover:-translate-y-0.5"
          >
            Let&apos;s Talk
          </Link>

          {/* Mobile hamburger — three lines, last one shorter */}
          <button
            ref={openButtonRef}
            type="button"
            className="md:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="block w-6 h-[1.5px] bg-ink" />
            <span className="block w-6 h-[1.5px] bg-ink" />
            <span className="block w-4 h-[1.5px] bg-ink self-end" />
          </button>
        </div>
      </header>

      {/* Mobile menu. It grows out of the hamburger corner as a circle, then the
          content follows in a stagger. `inert` keeps it out of the tab order while closed. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!menuOpen}
        className={`fixed inset-0 z-[100] flex h-[100dvh] flex-col overflow-y-auto bg-ink text-white transition-[clip-path] duration-700 ease-smooth md:hidden ${
          menuOpen
            ? "[clip-path:circle(150%_at_calc(100%-2.25rem)_2rem)]"
            : "pointer-events-none [clip-path:circle(0%_at_calc(100%-2.25rem)_2rem)]"
        }`}
      >
        {/* Top bar, mirroring the header so the X lands where the hamburger was */}
        <div className="flex h-[64px] shrink-0 items-center justify-between px-5">
          <span
            style={stagger(0)}
            className={`text-lg font-bold tracking-tight transition-all duration-500 ease-smooth ${reveal}`}
          >
            Rachael
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className={`-mr-2 p-2 text-white transition-transform duration-700 ease-smooth ${
              menuOpen ? "rotate-0" : "-rotate-90"
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" style={{ pointerEvents: "none" }}>
              <line x1="1.5" y1="1.5" x2="20.5" y2="20.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="20.5" y1="1.5" x2="1.5" y2="20.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Numbered links. Each word slides up out of a mask, and the divider draws in.
            Sizes use clamp() so the text follows the screen's width and height within sensible limits. */}
        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-5 py-[clamp(1rem,4svh,2rem)]">
          <p
            style={stagger(1)}
            className={`mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-soft transition-all duration-500 ease-smooth ${reveal}`}
          >
            Menu
          </p>
          <ul>
            {links.map((link, index) => {
              const isActive = active === link.href;
              return (
                <li key={link.label} className="relative">
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className="group flex items-center justify-between py-[clamp(0.5rem,1.8svh,1rem)]"
                  >
                    <span className="flex items-baseline gap-4 overflow-hidden">
                      <span
                        style={stagger(index + 2)}
                        className={`text-[12px] font-medium text-terracotta transition-all duration-700 ease-smooth ${
                          menuOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        style={stagger(index + 2)}
                        className={`block text-[length:clamp(1.625rem,min(8vw,6.5svh),2.5rem)] font-light leading-tight tracking-tight transition-all duration-700 ease-smooth group-hover:text-terracotta group-active:text-terracotta ${
                          isActive ? "text-terracotta" : "text-white"
                        } ${menuOpen ? "translate-y-0" : "translate-y-full"}`}
                      >
                        {link.label}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-[length:clamp(1.125rem,min(5vw,4svh),1.375rem)] text-terracotta transition-all duration-300 ease-smooth ${
                        isActive
                          ? "translate-x-0 opacity-100"
                          : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-active:translate-x-0 group-active:opacity-100"
                      }`}
                    >
                      →
                    </span>
                  </Link>
                  <span
                    aria-hidden="true"
                    style={stagger(index + 2)}
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-white/10 transition-transform duration-700 ease-smooth ${
                      menuOpen ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </li>
              );
            })}
          </ul>
        </nav>

        {/* CTA and contact details */}
        <div
          style={stagger(links.length + 2)}
          className={`flex shrink-0 flex-col gap-[clamp(1rem,3svh,1.5rem)] px-5 pb-[clamp(1.25rem,4svh,2rem)] transition-all duration-700 ease-smooth ${reveal}`}
        >
          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex w-full items-center justify-center rounded-full bg-terracotta px-8 py-4 text-base font-medium text-white transition-colors hover:bg-terracotta-hover"
          >
            Let&apos;s Talk
          </Link>
          <div className="flex flex-col gap-3 border-t border-white/10 pt-[clamp(1rem,3svh,1.5rem)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-soft">Get in touch</p>
            <a href={`mailto:${email}`} className="text-[15px] text-white transition-colors hover:text-terracotta">
              {email}
            </a>
            <div className="flex gap-6 text-[14px] text-ink-soft">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
