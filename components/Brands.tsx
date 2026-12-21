import { brands } from "@/content/site";

// The makes on the white page, no panel and no cards (user request: minimalist, not boxy). The makes run as
// one quiet type row between two hairlines (the kit's marquee-row moment: pauses under the pointer, has a
// pause button, stands still as a wrapped row under reduced motion and on a phone), split by small sky hex
// nuts (the mark's shape). Under it the three part grades as ruled columns, each with the same three rows so
// they read across as a comparison. Makes are set as type, never as logos.
export default function Brands() {
  return (
    <section className="section makes" id="brands" aria-labelledby="brands-h">
      <div className="wrap">
        <div className="section-head section-head--split">
          <h2 id="brands-h">{brands.h2}</h2>
          <p>{brands.lead}</p>
        </div>
        <div className="makes-marquee" data-moment="marquee-row" data-moment-opts='{"speed": 36}' aria-label={brands.label}>
          <ul className="mo-mq__track">
            {brands.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div className="grid grades">
          {brands.grades.map((g, i) => (
            <article className="span-4 grade" key={g.name}>
              <span className="grade__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{g.name}</h3>
              <p>{g.line}</p>
              <dl className="grade__rows">
                <div>
                  <dt>Made by</dt>
                  <dd>{g.madeBy}</dd>
                </div>
                <div>
                  <dt>Box</dt>
                  <dd>{g.box}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>
                    <span className="grade__price" data-level={g.price} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    {g.priceWord}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className="grades__note">
          {brands.note}{" "}
          <a className="link" href="#quote">{brands.noteLink}</a>
        </p>
      </div>
    </section>
  );
}
