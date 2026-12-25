import Image from "next/image";
import { campaign } from "@/lib/media";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate min-h-[560px] overflow-hidden bg-charcoal sm:min-h-[620px] lg:min-h-[min(760px,78svh)]">
      <Image
        src={campaign.hero.src}
        alt={campaign.hero.alt}
        fill
        priority
        sizes="100vw"
        style={{ objectPosition: campaign.hero.focal }}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative mx-auto flex min-h-[560px] max-w-[1600px] items-center px-6 py-16 sm:min-h-[620px] sm:px-10 lg:min-h-[min(760px,78svh)] lg:px-16">
        <div className="max-w-xl text-white">
          <p className="text-label text-white/75">Baba Clothing · Everyday streetwear</p>
          <h1 className="mt-7 max-w-[9ch] font-display text-[clamp(4rem,8.5vw,8rem)] leading-[0.84] tracking-[-0.035em]">
            Style.
            <br />
            <span className="italic">Redefined.</span>
          </h1>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
            Pieces that feel like you. Make your everyday look your own.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/shop" size="lg" className="border-white bg-white text-ink hover:bg-white/90">
              Explore the collection
            </ButtonLink>
            <ButtonLink href="/collections" size="lg" variant="outline" className="border-white/75 text-white hover:bg-white hover:text-ink">
              View collections
            </ButtonLink>
          </div>
          <p className="mt-10 text-label text-white/65">Your style, Your identity.</p>
        </div>
      </div>
      <div className="absolute bottom-6 right-6 text-[0.625rem] uppercase tracking-[0.2em] text-white/70 sm:bottom-8 sm:right-10">
        BABA CLOTHING
      </div>
    </section>
  );
}
