import Image from "next/image";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { campaign } from "@/lib/media";

export function Hero() {
  return (
    <section className="bg-ink text-paper">
      <Container className="grid min-h-[640px] items-center gap-8 py-10 sm:py-14 lg:min-h-[min(780px,calc(100svh-5rem))] lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:py-16">
        <div className="order-2 lg:order-1">
          <Reveal distance={18}>
            <p className="text-label text-paper/60">Baba Clothing · Your style, your identity</p>
            <h1 className="mt-7 max-w-[12ch] text-display text-[clamp(3.5rem,9vw,7.4rem)] leading-[0.86] text-paper">
              Made to
              <br />
              <span className="italic text-paper/65">stand apart.</span>
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-paper/70 sm:text-lg">
              A closer look at everyday streetwear. Discover the Baba Clothing concept,
              shaped around confident silhouettes and a distinct monochrome identity.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/shop" size="lg" variant="onDark" className="w-full sm:w-auto">
                Explore the collection
              </ButtonLink>
              <ButtonLink href="/about" variant="outlineOnDark" size="lg" className="w-full sm:w-auto">
                About Baba
              </ButtonLink>
            </div>
            <p className="mt-10 max-w-sm text-[0.625rem] uppercase leading-relaxed tracking-[0.18em] text-paper/45">
              Independent storefront concept · Product imagery and catalogue are illustrative
            </p>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal delay={0.08} distance={12}>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal sm:aspect-[5/4] lg:aspect-[0.86]">
              <Image
                src={campaign.hero.src}
                alt={campaign.hero.alt}
                fill
                preload
                sizes="(min-width: 1024px) 55vw, 100vw"
                style={{ objectPosition: campaign.hero.focal }}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[0.625rem] uppercase tracking-[0.2em] text-white sm:bottom-7 sm:left-7 sm:right-7">
                <span>Identity in every detail</span>
                <span>01 / 01</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
