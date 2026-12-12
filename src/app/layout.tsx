import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { site } from "@/lib/content";
import { FULL_MOTION, MOTION } from "@/lib/motion";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — Heavy Equipment Spare Parts, ${site.city}`,
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#f5f8ff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-motion={MOTION}
      data-scroll-behavior={FULL_MOTION ? undefined : "smooth"}
      className={`${bricolage.variable} ${interTight.variable} ${jetbrains.variable} antialiased`}
    >
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before hydration. */}
      <body className="min-h-full overflow-x-clip" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-ink focus:px-4 focus:py-3 focus:text-glacier"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
