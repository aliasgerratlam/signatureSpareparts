import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { products, whatsappLink, type ProductCategory } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Container, SectionLabel } from "@/components/ui/primitives";

/** Bento placement per tile (lg+). */
const layout = [
  "lg:col-span-7 lg:row-span-2", // JCB — hero tile
  "lg:col-span-5", // Volvo
  "lg:col-span-5", // Engine
  "lg:col-span-4", // Bobcat
  "lg:col-span-4", // Electrical
  "lg:col-span-4", // Glass
];

function ProductTile({ p, className, large }: { p: ProductCategory; className: string; large?: boolean }) {
  const img = images[p.image];
  return (
    <StaggerItem as="li" className={`${className} min-h-[340px] md:min-h-[360px] lg:min-h-0`}>
      <a
        href={whatsappLink(`Hello, I'm looking for ${p.title}.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-full flex-col justify-end overflow-hidden rounded-[3px] bg-black text-glacier on-dark"
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          quality={70}
          sizes={large ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"}
          className="object-cover opacity-90 transition-[scale,opacity] duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:opacity-75 group-focus-visible:opacity-75 motion-full:duration-700 motion-full:group-hover:scale-110 motion-full:group-focus-visible:scale-110"
        />
        {/* legibility scrim */}
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/0" />

        <span className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-6">
          <span className="t-label rounded-[2px] bg-glacier/90 px-2 py-1 text-ink">{p.code}</span>
          <span className="flex size-11 items-center justify-center rounded-full border border-white/40 bg-black/20 backdrop-blur transition-[background-color,border-color,rotate] duration-300 ease-out-expo group-hover:border-glacier group-hover:bg-glacier group-hover:text-ink motion-full:duration-500 motion-full:group-hover:rotate-45">
            <ArrowUpRight aria-hidden className="size-4" />
          </span>
        </span>

        <span className="relative block p-5 md:p-7">
          <span className={`block font-display font-semibold tracking-[-0.03em] ${large ? "text-[2.2rem] md:text-[3.2rem] leading-[0.95]" : "text-[1.7rem] leading-none"}`}>
            {p.title}
          </span>
          <span className={`mt-3 block max-w-[30rem] text-[0.95rem] text-glacier/85 ${large ? "" : "line-clamp-2"}`}>
            {p.blurb}
          </span>
          {/* parts list — always visible */}
          <span className="mt-4 flex flex-wrap gap-1.5 pt-4">
            {p.parts.map((part) => (
              <span key={part} className="rounded-[2px] border border-white/25 px-2 py-1 font-mono text-[0.7rem] tracking-wide text-glacier/90">
                {part}
              </span>
            ))}
          </span>
          <span className="sr-only"> — enquire on WhatsApp (opens in new tab)</span>
        </span>
      </a>
    </StaggerItem>
  );
}

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="relative bg-glacier py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <SectionLabel index="02">Products</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="products-title" className="t-h2 mt-6">
                Explore our products
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
            <p className="text-steel">
              Six specialist ranges covering the machine, the engine that drives it and the
              electrics that start it. Thousands of references — and if it isn’t on the shelf,
              we’ll source it.
            </p>
          </Reveal>
        </div>

        <Stagger
          as="ul"
          className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-12 lg:gap-4"
        >
          {products.map((p, i) => (
            <ProductTile
              key={p.slug}
              p={p}
              large={i === 0}
              className={`${layout[i]} ${i === 0 || i === products.length - 1 ? "md:col-span-2" : ""}`}
            />
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
