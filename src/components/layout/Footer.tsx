import { ArrowUp } from "lucide-react";
import { nav, site } from "@/lib/content";
import { Container, UnderlineLink } from "@/components/ui/primitives";
import { socialIconFor } from "@/components/ui/SocialIcons";
import { Logo } from "./Logo";

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="t-label text-steel">{title}</h3>
      <ul className="mt-5 space-y-2.5 text-[0.95rem]">{children}</ul>
    </div>
  );
}

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative overflow-hidden bg-frost pt-20 md:pt-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-[22rem] text-steel">
              Heavy equipment spare parts, engines and electrical systems — supplied and supported
              from {site.city}.
            </p>
            <ul className="mt-8 flex gap-2" aria-label="Social media">
              {site.social.map((s) => {
                const Icon = socialIconFor[s.name];
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      aria-label={s.name}
                      className="flex size-11 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-glacier"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <Col title="Navigate">
              {nav.map((n) => (
                <li key={n.href}>
                  <UnderlineLink href={n.href} className="text-ink/80 hover:text-ink">
                    {n.label}
                  </UnderlineLink>
                </li>
              ))}
            </Col>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <h3 className="t-label text-steel">Visit &amp; contact</h3>
            <address className="mt-5 not-italic text-[0.95rem] leading-relaxed text-ink/80">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <ul className="mt-4 space-y-1.5 text-[0.95rem]">
              <li>
                <UnderlineLink href={site.phoneHref} className="font-mono text-[0.88rem] text-ink">
                  {site.phone}
                </UnderlineLink>
              </li>
              <li>
                <UnderlineLink href={site.phoneAltHref} className="font-mono text-[0.88rem] text-ink">
                  {site.phoneAlt}
                </UnderlineLink>
              </li>
              <li>
                <UnderlineLink href={`mailto:${site.email}`} className="text-ink">
                  {site.email}
                </UnderlineLink>
              </li>
            </ul>
            <dl className="mt-6 space-y-1 text-sm">
              {site.hours.map((h) => (
                <div key={h.days} className="flex gap-3">
                  <dt className="w-20 shrink-0 text-steel">{h.days}</dt>
                  <dd className="text-ink/80">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 py-6 text-xs text-steel md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} L.L.C. All rights reserved.
          </p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-ink transition-colors hover:text-sky-deep">
            Back to top <ArrowUp aria-hidden className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
