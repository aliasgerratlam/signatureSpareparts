import { hero, site } from "@/content/site";
import SliderController from "./SliderController";

// Redesign (dark industrial, the client's pick): the kit's `photo` hero with the words set straight on the
// photograph (data-box="none", data-tone="dark"), three photographs, one per machine range (client brief
// over the kit's no-carousel rule). A navy shade from the left keeps the white type legible on any
// photograph (the client chose type-on-photo over the dealt product stage).
// The h1 stays; the lead changes with the slide. The slides advance on their own (user request): each new
// photograph wipes in behind a lime edge while the last one drifts back (SliderController + page.css).
const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

export default function HeroSlider() {
  const { slides } = hero;
  return (
    <section
      className="hero hero--photo hero--slider"
      data-enter
      data-calm="left"
      data-box="none"
      data-tone="dark"
      data-slider
      data-active="0"
      aria-labelledby="hero-h"
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <picture
          key={s.id}
          className="hero__bg"
          data-slide={i}
          data-active={i === 0 ? "" : undefined}
          style={{ "--ly-pos": s.photo.pos, "--ly-pos-phone": s.photo.posPhone } as React.CSSProperties}
        >
          <img
            src={s.photo.src}
            srcSet={s.photo.srcSet}
            sizes="100vw"
            width={s.photo.width}
            height={s.photo.height}
            alt={i === 0 ? s.photo.alt : ""}
            aria-hidden={i === 0 ? undefined : true}
            data-alt={s.photo.alt}
            fetchPriority={i === 0 ? "high" : "low"}
            decoding="async"
            data-source="stand-in"
            data-subject={s.label}
          />
        </picture>
      ))}
      {/* the lime edge that leads each wipe; SliderController restarts it on every change */}
      <span className="hero-edge" aria-hidden="true" />

      <div className="wrap">
        <div className="hero-text">
          <div className="hero__text">
            <h1 id="hero-h">{hero.h1}</h1>
            <div className="hero-leads">
              {slides.map((s, i) => (
                <p
                  key={s.id}
                  className="hero__lead"
                  data-slide={i}
                  data-active={i === 0 ? "" : undefined}
                  aria-hidden={i === 0 ? undefined : true}
                >
                  {s.lead}
                </p>
              ))}
            </div>

            {/* a phone shows the photograph above the words and one button to the quote section */}
            <div className="btn-row hero-phone-cta">
              <a className="btn btn--primary" href="#quote">
                {site.mainAction}
                {arrow}
              </a>
            </div>
          </div>

          <div className="hero-tabs" role="group" aria-label="Machine ranges">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className="hero-tab"
                data-go={i}
                aria-current={i === 0 ? "true" : undefined}
                aria-label={`Show ${s.label.toLowerCase()}`}
              >
                <span className="hero-tab__track" aria-hidden="true">
                  <span className="hero-tab__fill" />
                </span>
                <span className="hero-tab__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="hero-tab__name">{s.short}</span>
              </button>
            ))}
            <button type="button" className="hero-pause" data-pause aria-label="Pause the slideshow">
              <span className="hero-pause__icon" data-icon-pause>
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                  <path d="M5 3v10M11 3v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <span className="hero-pause__icon" data-icon-play hidden>
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                  <path d="M5 3.2v9.6L12.8 8z" fill="currentColor" />
                </svg>
              </span>
            </button>
          </div>
          <p className="sr-only" aria-live="polite" data-slide-status />
        </div>
      </div>
      <SliderController />
    </section>
  );
}
