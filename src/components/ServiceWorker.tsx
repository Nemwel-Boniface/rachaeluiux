"use client";

import { useEffect } from "react";

// Registers the offline service worker in production builds only, so local
// development never serves stale cached pages.
export default function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // The site works without it; installing and offline support are extras.
    });
  }, []);

  return null;
}
