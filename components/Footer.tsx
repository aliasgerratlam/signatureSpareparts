import { close, ranges, site } from "@/content/site";
import { Logo } from "./Nav";

// footer.closing: dealt close-type (row 1) and footer-dark (row 2), one screen.
// Credits: the one line photos.mjs credits prints, opening the list on /credits.
export default function Footer() {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">{close.h2}</h2>
            <p>{close.line}</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="#quote">
            {site.mainAction}
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
              <path className="m-arrow__stem" d="M1 6h8" />
              <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
            </svg>
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <Logo />
              <p className="footer__lede">{close.lede}</p>
            </div>
            <div className="span-3 start-5 footer__col">
              <h3>Parts</h3>
              <ul>
                {ranges.items.map((r) => (
                  <li key={r.id}>
                    <a href={`#${r.id}`}>{r.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="span-2 start-8 footer__col">
              <h3>Company</h3>
              <ul>
                <li><a href="#brands">Brands</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#industries">Industries</a></li>
              </ul>
            </div>
            <div className="span-3 start-10 footer__col footer__contact">
              <h3>Contact</h3>
              <ul>
                {site.phones.map((t) => (
                  <li key={t.href}><a href={t.href}>{t.label}</a></li>
                ))}
                {site.emails.map((e) => (
                  <li key={e}><a href={`mailto:${e}`}>{e}</a></li>
                ))}
                <li><span data-assumed>{site.town}</span></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 {site.name}</span>
            <span className="t-small">Product names and logos are trademarks of their owners.</span>
            <a className="credits" href="/credits">
              Photographs via Wikimedia Commons
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
