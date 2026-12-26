import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Lets Android and iPhone install the site to the home screen as an app.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Rachael Ngotho — UI/UX & Product Designer",
    short_name: "Rachael",
    description:
      "UI/UX and product designer turning complex ideas into intuitive digital products.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#EDEAE4",
    theme_color: "#ffffff",
    categories: ["design", "portfolio"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
