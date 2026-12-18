import Image from "next/image";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { campaign } from "@/lib/media";

export function Hero() {
  return (
    <section className="bg-bone">
      <Container className="grid min-h-[600px] items-center gap-8 py-8 sm:py-12 lg:min-h-[min(720px,calc(100svh-5rem))] lg:grid-cols-[0.78fr_1.22fr] lg:gap-12 lg:py-12">
        <div className="order-2 py-5 lg:order-1 lg:py-10">
          <Reveal distance={18}>
            <p className="text-label text-ink/55">Baba Clothing · Everyday streetwear</p>
            <h1 className="mt-7 max-w-[10ch] text-display text-[clamp(4rem,8vw,7.5rem)] leading-[0.86]">
              Style.
              <br />
              <span className="italic text-ink/55">Redefined.</span>
            </h1>
            <p className="mt-7 max-w-sm text-base leading-relaxed text-ink/65 sm:text-lg">
              Pieces that feel like you. Discover an everyday edit shaped by personal style
              and the freedom to make it your own.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/shop" size="lg" className="w-full sm:w-auto">
                Explore the collection
              </ButtonLink>
              <ButtonLink href="/collections" size="lg" variant="outline" className="w-full sm:w-auto">
                View collections
              </ButtonLink>
            </div>
            <p className="mt-9 text-label text-ink/45">Your style, Your identity.</p>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal delay={0.08} distance={12}>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal sm:aspect-[5/4] lg:aspect-[0.94]">
              <Image
                src={campaign.hero.src}
                alt={campaign.hero.alt}
                fill
                preload
                sizes="(min-width: 1024px) 60vw, 100vw"
                style={{ objectPosition: campaign.hero.focal }}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[0.625rem] uppercase tracking-[0.2em] text-white sm:bottom-7 sm:left-7 sm:right-7">
                <span>Baba Clothing</span>
                <span>01 / 01</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
