import type { Metadata } from "next";
import credits from "@/public/photos/credits.json";
import { hero, industries, ranges, site } from "@/content/site";
import { Logo } from "@/components/Nav";

export const metadata: Metadata = {
  title: `Photo credits: ${site.name}`,
  description: "Sources and licences of the photographs on the Signature Spares Trading website.",
};

type Credit = { id: string; alt: string; by: string; licence: string; licenceUrl?: string; page: string; source: string };

// Only the photographs the home page shows, in page order.
const used = [...hero.slides.map((s) => s.photo), ...ranges.items.map((r) => r.photo), ...industries.chapters.map((c) => c.photo)];
const usedIds = used.map((p) => p.src.match(/photo-(f\d+)/)?.[1]).filter(Boolean) as string[];
const all = (Array.isArray(credits) ? credits : Object.values(credits)) as Credit[];
const list = usedIds.map((id) => all.find((c) => c.id === id)).filter(Boolean) as Credit[];

export default function Credits() {
  return (
    <main id="top" className="credits-page">
      <div className="wrap stack-6">
        <Logo />
        <h1>Photo credits</h1>
        <p className="t-lead measure">
          The photographs on this site are licensed from Wikimedia Commons. Each line names the author and the licence.
        </p>
        <ul className="rows">
          {list.map((c) => (
            <li key={c.id}>
              <span className="rows__name">
                <a className="link-plain" href={c.page}>
                  {c.alt}
                </a>
              </span>
              <span className="rows__value t-small">
                {c.by},{" "}
                {c.licenceUrl ? <a href={c.licenceUrl}>{c.licence}</a> : c.licence}
              </span>
            </li>
          ))}
        </ul>
        <p>
          <a className="link" href="/">
            Back to the home page
          </a>
        </p>
      </div>
    </main>
  );
}
