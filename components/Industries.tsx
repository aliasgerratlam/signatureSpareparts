import { industries } from "@/content/site";

// Redesign: the four kinds of operation as one row of tall photographs (photo-chapters is not dealt to a
// tech page). Each photograph uses its 4:5 crop, zooms a little inside its frame under the pointer, and has
// its words under it on the page's ground.
function portraitSrcSet(photo: (typeof industries.chapters)[number]["photo"]) {
  const id = photo.src.match(/photo-(f\d+)/)?.[1];
  return `/photos/photo-${id}-600x750.webp 600w, /photos/photo-${id}-780x975.webp 780w`;
}

export default function Industries() {
  return (
    <section className="section" id="industries" aria-labelledby="industries-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <h2 id="industries-h">{industries.h2}</h2>
          <p>{industries.lead}</p>
        </div>
        <div className="grid industries">
          {industries.chapters.map((c) => (
            <article className="span-3 industry" key={c.title}>
              <figure className="industry__pic">
                <img
                  src={`/photos/photo-${c.photo.src.match(/photo-(f\d+)/)?.[1]}-600x750.webp`}
                  srcSet={portraitSrcSet(c.photo)}
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 310px"
                  width={600}
                  height={750}
                  alt={c.photo.alt}
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject={c.title}
                />
              </figure>
              <h3>{c.title}</h3>
              <p>{c.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
