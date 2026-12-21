import { nav, ranges, site } from "@/content/site";
import NavController from "./NavController";

// Header (2026 restyle, user request): nav-centre, full-width so nothing scrolls beside it (taste-skill nav-covers).
// Over the hero the band is clear and the photo runs to the top edge; once the page scrolls it turns into an opaque
// deep-navy band. The links sit in one capsule with a lime glide that follows the pointer and rests on the section on
// screen. "Parts" opens a floating card of the four ranges with their photographs. system.js runs the phone sheet.
const rangeHints: Record<string, string> = {
  forklift: "Cylinders, mast rollers, brakes, tyres",
  construction: "Tracks, pumps, teeth, filters",
  crane: "Hoists, hook blocks, gear motors",
  trucks: "Brakes, clutches, alternators, radiators",
};

export function Logo() {
  return (
    <a className="nav__logo" href="#top" aria-label={site.name}>
      <span className="mark" data-mark="nut" aria-hidden="true" />
      <span className="logo__words" aria-hidden="true">
        <span className="logo__name">Signature Spares</span>
        <span className="logo__sub">Trading · Oman</span>
      </span>
    </a>
  );
}

export default function Nav() {
  const [parts, ...rest] = nav;
  return (
    <header className="nav nav--centre nav--float" data-nav>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <span className="nav__glide" aria-hidden="true" />
          <div className="nav__item">
            <a className="nav__link" href={parts.href} data-spy={parts.href.slice(1)}>
              {parts.label}{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap nav__panel">
                {ranges.items.map((r) => (
                  <a key={r.id} className="menu-card" href={`#${r.id}`}>
                    <span className="menu-card__pic">
                      <img
                        src={r.photo.srcSet.split(" ")[0] /* the 500w file */}
                        width={500}
                        height={Math.round((500 * r.photo.height) / r.photo.width)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                    <span className="menu-card__title">{r.title}</span>
                    <span className="menu-card__hint">{rangeHints[r.id]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {rest.map((n) => (
            <div className="nav__item" key={n.href}>
              <a className="nav__link" href={n.href} data-spy={n.href.slice(1)}>
                {n.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="#quote">
            {site.mainAction}
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 6h14M5 12h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <NavController />
    </header>
  );
}
