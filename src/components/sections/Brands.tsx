import { brands } from "@/lib/content";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Container, SectionLabel } from "@/components/ui/primitives";

/** Typographic wordmarks — swap for licensed SVG logos when available. */
const wordmarkStyle: Record<string, string> = {
  JCB: "font-black tracking-[-0.04em] text-[2.1rem] md:text-[2.75rem]",
  "Volvo CE": "font-semibold tracking-[0.18em] uppercase text-[1.05rem] md:text-[1.4rem]",
  Bobcat: "font-extrabold italic tracking-[-0.03em] text-[1.7rem] md:text-[2.2rem]",
  Perkins: "font-semibold tracking-[-0.02em] text-[1.6rem] md:text-[2.1rem]",
  Cummins: "font-bold uppercase tracking-[0.02em] text-[1.35rem] md:text-[1.75rem]",
  Deutz: "font-bold uppercase tracking-[0.12em] text-[1.35rem] md:text-[1.75rem]",
  Kubota: "font-extrabold uppercase tracking-[0.04em] text-[1.35rem] md:text-[1.75rem]",
  Isuzu: "font-bold uppercase tracking-[0.2em] text-[1.25rem] md:text-[1.65rem]",
  Hino: "font-black uppercase tracking-[0.06em] text-[1.5rem] md:text-[1.95rem]",
  Mitsubishi: "font-semibold tracking-[-0.01em] text-[1.35rem] md:text-[1.75rem]",
  WPS: "font-black tracking-[0.08em] text-[1.6rem] md:text-[2.1rem]",
  Letrika: "font-semibold lowercase tracking-[-0.02em] text-[1.6rem] md:text-[2.1rem]",
};

export function Brands() {
  return (
    <section id="brands" aria-labelledby="brands-title" className="relative bg-glacier py-24 md:py-32">
      <Container className="flex flex-col gap-12 md:gap-16">
        <div className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
          <Reveal>
            <SectionLabel index="06">Supporting brands</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="brands-title" className="t-h2 mt-6">
              The names behind the machines.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-[32rem] text-steel">
              We supply parts for the machines, engines and electrical systems Oman’s contractors
              rely on most.
            </p>
          </Reveal>
        </div>

        <div>
          <Stagger as="ul" className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {brands.map((b) => (
              <StaggerItem
                as="li"
                key={b.name}
                className="flex h-24 items-center justify-center rounded-[3px] bg-glacier md:h-32"
              >
                <span className={`font-display leading-none text-ink/60 ${wordmarkStyle[b.name] ?? ""}`}>
                  {b.name}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
