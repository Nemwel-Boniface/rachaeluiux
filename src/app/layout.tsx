import type { Metadata, Viewport } from "next";
import ServiceWorker from "@/components/ServiceWorker";

const siteUrl = "https://rachaelngotho.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Rachael Ngotho — UI/UX & Product Designer",
    template: "%s | Rachael Ngotho",
  },

  description:
    "Rachael Ngotho is a UI/UX and product designer who helps businesses turn complex ideas into intuitive digital products. Available for product design, UX research, and design systems work.",

  keywords: [
    "UI/UX designer",
    "product designer",
    "UX research",
    "design systems",
    "Figma",
    "product strategy",
    "Rachael Ngotho",
    "interface design",
    "prototyping",
    "African designer",
    "Kenyan designer",
    "Nairobi designer",
    "Nairobi UI/UX designer",
    "Kenyan UI/UX designer",
    "website designer Kenya",
    "product designer Kenya",
    "product designer Nairobi",
    "systems UI designer",
    "design systems Kenya",
    "UI designer Nairobi",
    "UX designer Nairobi",
    "freelance designer Kenya",
    "digital product designer",
    "mobile app designer",
    "web designer Nairobi",
    "brand and UX designer",
    "East Africa designer",
  ],

  authors: [{ name: "Rachael Ngotho", url: "https://www.linkedin.com/in/rachaelngotho/" }],

  creator: "Rachael Ngotho",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Rachael Ngotho",
    title: "Rachael Ngotho - UI/UX & Product Designer",
    description:
      "Designing thoughtful digital experiences that solve real problems. Product strategy, UX research, and interface design.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rachael Ngotho - UI/UX & Product Designer",
    description:
      "Designing thoughtful digital experiences that solve real problems. Product strategy, UX research, and interface design.",
    creator: "@rachaelngotho",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Each page sets its own canonical URL; this one is the homepage's.
  alternates: {
    canonical: "/",
  },

  // Home screen app on iPhone: full screen, with its own name under the icon.
  appleWebApp: {
    capable: true,
    title: "Rachael",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  // Matches the header, so the phone's status bar blends into it.
  themeColor: "#fbf8f4",
  // Lets the page use the full screen on phones with a notch; the styles pad for the safe areas.
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Each page brings its own stylesheet (home.css, eventsi.css), so nothing is styled here. */}
      <body>
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
