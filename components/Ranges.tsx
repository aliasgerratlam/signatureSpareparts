import { ranges } from "@/content/site";

// The four ranges as a row of upright catalogue cards (two-up on tablets, stacked on phones): the part
// close-up in an inset frame with a navy index tag, the title, the use line, the typical parts marked with
// small hex nuts (the mark's shape), and a footer link to the quote form that covers the whole card.
// Hover lifts the card, zooms the photo, turns the nuts one after another and fills the footer lime.
type Item = (typeof ranges.items)[number];

function RangeCard({ item, index }: { item: Item; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article
      className="card range-card span-3"
      id={item.id}
      aria-labelledby={`${item.id}-h`}
      style={{ "--i": index } as React.CSSProperties}
    >
      <figure className="range-card__pic">
        <img
          src={item.photo.src}
          srcSet={item.photo.srcSet}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 300px"
          width={item.photo.width}
          height={item.photo.height}
          alt={item.photo.alt}
          loading="lazy"
          decoding="async"
          data-source="stand-in"
          data-subject={item.title}
        />
        <span className="range-card__num" aria-hidden="true">
          {num}
        </span>
      </figure>
      <div className="range-card__body">
        <h3 id={`${item.id}-h`}>{item.title}</h3>
        <p>{item.line}</p>
        <ul className="range-card__parts" aria-label={`Typical ${item.title.toLowerCase()}`}>
          {item.parts.map((part, j) => (
            <li key={part} style={{ "--j": j } as React.CSSProperties}>
              {part}
            </li>
          ))}
        </ul>
      </div>
      <a className="range-card__go" href="#quote">
        <span>
          Send a part number<span className="sr-only"> for {item.title.toLowerCase()}</span>
        </span>
        <span className="range-card__arrow" aria-hidden="true">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 10h12M11 5l5 5-5 5" />
          </svg>
        </span>
      </a>
    </article>
  );
}

export default function Ranges() {
  return (
    <section className="section" id="ranges" aria-labelledby="ranges-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <h2 id="ranges-h">
            {ranges.h2} <span className="muted">{ranges.h2Muted}</span>
          </h2>
        </div>
        <div className="grid range-grid">
          {ranges.items.map((item, i) => (
            <RangeCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
