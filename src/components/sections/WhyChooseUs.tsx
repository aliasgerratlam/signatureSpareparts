import Image from "next/image";
import { Boxes, MessagesSquare, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { reasons } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { Container, SectionLabel } from "@/components/ui/primitives";

const icons: Record<(typeof reasons)[number]["icon"], LucideIcon> = {
  shield: ShieldCheck,
  advice: MessagesSquare,
  stock: Boxes,
  dispatch: Truck,
};

export function WhyChooseUs() {
  return (
    <section id="why" aria-labelledby="why-title" className="on-dark relative isolate overflow-hidden bg-black py-24 text-glacier md:py-32 lg:py-40">
      {/* Background photo + black overlay */}
      <Image
        src={images.warehouse.src}
        alt=""
        aria-hidden
        fill
        quality={70}
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-black/75" />
      <Container className="relative">
        {/* Intro */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="04" tone="dark">
                Why choose us
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="why-title" className="t-h2 mt-6">
                Downtime is expensive. <span className="text-cyan">Guesswork is worse.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="t-lead max-w-120 text-ice/80">
              Contractors, rental fleets and workshops come to us because we get the part right
              — and get it there quickly.
            </p>
          </Reveal>
        </div>

        {/* Reason cards */}
        <ol className="mt-14 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => {
            const Icon = icons[r.icon];
            return (
              <Reveal
                as="li"
                key={r.title}
                delay={0.05 * i}
                className="group flex flex-col rounded-md border border-white/10 bg-white/4 p-7 backdrop-blur-md transition-[border-color,background-color,transform] duration-300 hover:border-cyan/60 hover:bg-white/7 motion-full:duration-500 motion-full:hover:-translate-y-1 md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-full border border-white/15 text-cyan transition-[background-color,color,border-color] duration-300 motion-full:duration-500 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-sm text-cyan">0{i + 1}</span>
                </div>
                <h3 className="mt-10 font-display text-[1.5rem] leading-[1.08] font-semibold tracking-[-0.02em]">
                  {r.title}
                </h3>
                <p className="mt-4 text-[0.95rem] text-ice/75">{r.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
