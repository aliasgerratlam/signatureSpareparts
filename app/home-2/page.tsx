import type { Metadata } from "next";
import Nav from "@/components/Nav";
import HeroSlider from "@/components/HeroSlider";
import Ranges from "@/components/Ranges";
import Process from "@/components/Process";
import Brands from "@/components/Brands";
import Industries from "@/components/Industries";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.title} (home 2)`,
  robots: { index: false, follow: false },
};

/*
  Home 2: the same page as app/page.tsx with an alternative palette (user request): amber #ffb100 takes the
  lime's place (buttons, brand band, fills, rings on dark) and blue #27aae1 the sky's and the navy's. The navy's
  text/marker role also uses the exact #27aae1 (user choice, accepted knowing it is ~2.6:1 on white). Cream and the
  inverse ink are warmed to sit with the amber. Only the colour tokens change: layout.tsx's :root block is in
  <head>, this one comes later in the document, so it wins at equal specificity.
*/
const palette2 = `:root {
  --p-accent: #ffb100; --p-accent-ink: #0b1530; --p-action: #ffb100; --p-action-ink: #0b1530;
  --p-inv-ink: #f6f1e4; --p-inv-accent: #ffb100; --p-inv-accent-ink: #0b1530; --p-inv-action: #ffb100; --p-inv-action-ink: #0b1530;
  --c-lime: #ffb100; --c-sky: #27aae1; --c-navy: #27aae1; --c-cream: #fff4dc;
}
.ground-brand .step-num { color: #ffffff; background: var(--c-deep); border: 2px solid var(--c-deep); }`;

export default function Home2() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: palette2 }} />
      <Nav />
      <main id="top">
        <HeroSlider />
        <Ranges />
        <Brands />
        <Process />
        <Industries />
        <QuoteForm />
      </main>
      <Footer />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href="#quote">
          {site.mainAction}
        </a>
      </nav>
    </>
  );
}
