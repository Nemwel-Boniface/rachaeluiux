"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// The video plays while a mouse is over the card, or while at least half of it is on screen.
// The still image sits on top until the video is actually playing. Phones and tablets get a
// lighter 960px copy, and the video starts buffering a screen before it scrolls into view.
export default function ProjectMedia() {
  const media = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const box = media.current;
    const vid = video.current;
    const card = box?.closest(".proj");
    if (!box || !vid || !card) return;

    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    vid.src = matchMedia("(max-width: 820px)").matches ? "/media/eventsi-show-mobile.mp4" : "/media/eventsi-show.mp4";
    let hover = false;
    let seen = false;
    const sync = () => {
      if (hover || (seen && !calm)) vid.play().catch(() => {});
      else {
        vid.pause();
        box.classList.remove("playing");
      }
    };
    const playing = () => box.classList.add("playing");
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        hover = true;
        sync();
      }
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        hover = false;
        sync();
      }
    };
    const open = () => card.querySelector<HTMLAnchorElement>(".open")?.click();

    vid.addEventListener("playing", playing);
    card.addEventListener("pointerenter", enter as EventListener);
    card.addEventListener("pointerleave", leave as EventListener);
    box.addEventListener("click", open);
    const io = new IntersectionObserver(
      (es) => {
        seen = es[0].intersectionRatio > 0.5;
        sync();
      },
      { threshold: [0, 0.5, 1] }
    );
    io.observe(box);

    const near = new IntersectionObserver(
      (es) => {
        if (!es[0].isIntersecting) return;
        near.disconnect();
        vid.preload = "auto";
        vid.load();
        sync();
      },
      { rootMargin: "100% 0px" }
    );
    near.observe(box);

    return () => {
      io.disconnect();
      near.disconnect();
      vid.removeEventListener("playing", playing);
      card.removeEventListener("pointerenter", enter as EventListener);
      card.removeEventListener("pointerleave", leave as EventListener);
      box.removeEventListener("click", open);
    };
  }, []);

  return (
    <div className="media" ref={media}>
      <div className="screen">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Video of the Eventsi dashboard in use"
        />
        <div className="still">
          <Image
            src="/images/eventsi-show.jpg"
            alt="Eventsi, designed by Rachael Ngotho: the dashboard and events screens"
            fill
            sizes="(min-width: 1160px) 1116px, calc(100vw - 44px)"
          />
        </div>
      </div>
    </div>
  );
}
