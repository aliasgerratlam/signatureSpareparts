import Nav from "@/components/Nav";
import HeroSlider from "@/components/HeroSlider";
import Ranges from "@/components/Ranges";
import Process from "@/components/Process";
import Brands from "@/components/Brands";
import Industries from "@/components/Industries";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

/*
  type: product, site-kind tech (redesign, dark industrial: chosen by the client) - spare parts for forklifts,
        construction machinery, cranes and trucks, Oman
  deal: hero photo with type on the photograph (client pick over the dealt product stage), as a 3-slide slider
        (client brief), nav nav-centre (restyled: clear band over the hero, links with a glide, Parts card with photos; user request), close close-type, footer footer-dark, rhythm brand-band (#process, lime),
        buttons arrow, mark initial, grounds bg-band (#process)
  palette: the client's own through start.mjs brand --page tech (deep navy page, cream ink, lime action); type: plex
  moments: marquee-row in #brands (the client asked for a brand marquee)
  screens at 1440x900: hero 1 / ranges 1 / brands 1 / process 1 / industries 1 / quote 1 / closing 1
*/
export default function Home() {
  return (
    <>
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
      {/* phone action bar (taste-skill system.md, Nav): system.js shows it once the hero's button has
          scrolled away and hides it while the screen already shows the action */}
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href="#quote">
          {site.mainAction}
        </a>
      </nav>
    </>
  );
}
