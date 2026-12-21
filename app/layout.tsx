import type { Metadata, Viewport } from "next";
import "./globals.css";
import KitScripts from "@/components/KitScripts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    title: site.title,
    description: "Forklift, construction machinery, crane and truck parts, quoted line by line from your part numbers.",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "tech", "page-type": "product" },
  // canonical: added once the client's domain is known (listed in the build report)
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

// Palette: the client's own colours. White page and deep-navy text (user request, replacing the dark page); lime
// action; the brand band (.ground-brand) is the lime; the inverse (the footer) is deep navy with cream text; the
// client's navy #2f4f91 and sky #52a4ca carry markers and highlights. Muted set for 7:1 on white.
const tokens = `:root {
  --p-bg: #ffffff; --p-surface: #f3f5f9; --p-ink: #0b1530; --p-muted: #4b5873;
  --p-accent: #d3d769; --p-accent-ink: #0b1530; --p-action: #d3d769; --p-action-ink: #0b1530;
  --p-inv-bg: #0b1530; --p-inv-surface: #121e3e; --p-inv-ink: #f2f5e3; --p-inv-muted: #a3b0c7;
  --p-inv-accent: #d3d769; --p-inv-accent-ink: #0b1530; --p-inv-action: #d3d769; --p-inv-action-ink: #0b1530;
  --c-lime: #d3d769; --c-sky: #52a4ca; --c-navy: #2f4f91; --c-cream: #fafcdc; --c-deep: #0b1530; --c-card: #121e3e;
  --font-display: "IBM Plex Sans", system-ui, sans-serif;
  --font-text: "IBM Plex Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
  --ly-scale: 0.98;
}`;

// The hero waits for motion.js instead of flashing; the 700ms mark shows it if the script is late.
const enterGuard =
  "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="product" data-radius="soft" data-buttons="arrow" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <style dangerouslySetInnerHTML={{ __html: tokens }} />
        <link rel="stylesheet" href="/assets/page.css" />
        <script dangerouslySetInnerHTML={{ __html: enterGuard }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/photo-chapters/moment.js" />
        <link rel="modulepreload" href="/assets/moments/marquee-row/moment.js" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
