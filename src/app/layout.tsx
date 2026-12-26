import type { Metadata, Viewport } from "next";
import "./globals.css";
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

  alternates: {
    canonical: siteUrl,
  },

  // Home screen app on iPhone: full screen, with its own name under the icon.
  appleWebApp: {
    capable: true,
    title: "Rachael",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  // Matches the white header, so the phone's status bar blends into it.
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Lets CSS hide scroll-reveal content only when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="text-ink">
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
