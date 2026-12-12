import Image from "next/image";
import { site } from "@/lib/content";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Container } from "@/components/ui/primitives";
import { EnquiryButton } from "@/components/enquiry/EnquiryModal";

/** Shared sizing: full-width stacked on phones, side by side from `sm` up. */
const ctaBtn =
  "min-h-13 w-full whitespace-nowrap px-5 font-display text-[0.85rem] font-bold uppercase tracking-[0.04em] sm:w-auto sm:px-7 sm:text-[0.92rem]";

export function CTA() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative pb-24 pt-8 md:pb-32">
      <Container>
        <div className="relative">
          {/* Full-bleed-feel image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-ice sm:aspect-[16/10] lg:aspect-[21/9]">
            <Image
              src={images.cta.src}
              alt={images.cta.alt}
              fill
              quality={70}
              sizes="(min-width: 1440px) 1340px, 100vw"
              className="object-cover object-[50%_60%]"
            />
          </div>

          {/* Overlapping navy block */}
          <Reveal
            y={40}
            className="on-dark relative -mt-24 mx-3 bg-gradient-to-br from-ink to-[#173a6b] p-7 text-glacier sm:mx-6 sm:p-10 md:-mt-40 md:max-w-[640px] lg:absolute lg:-bottom-16 lg:left-12 lg:mx-0 lg:mt-0 lg:max-w-[600px] lg:p-12"
          >
            <p className="t-label text-cyan">07 — Get in touch</p>
            <h2 id="cta-title" className="t-h2 mt-5">
              Need a part today?
            </h2>
            <p className="mt-5 max-w-[30rem] text-ice/85">
              Send us the part number, a photo or just the machine model and serial. Our desk will
              confirm availability and price — usually within the hour.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <EnquiryButton
                icon={false}
                className={`${ctaBtn} border-2 border-cyan! bg-cyan! text-ink! hover:border-[#ffd000]! hover:bg-[#ffd000]!`}
              >
                Request a corporate quote
              </EnquiryButton>
              <Button
                href={site.phoneHref}
                icon={false}
                variant="ghost-dark"
                className={`${ctaBtn} border-2 border-white! text-white hover:bg-white! hover:text-ink!`}
              >
                Contact sales desk
              </Button>
            </div>
          </Reveal>
        </div>
        <div aria-hidden className="hidden h-16 lg:block" />
      </Container>
    </section>
  );
}
