import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { campaign } from "@/lib/media";

export function Hero() {
  return (
    <section className="relative isolate min-h-[500px] overflow-hidden bg-charcoal sm:min-h-[540px] lg:min-h-[min(650px,72svh)]">
      <Image
        src={campaign.hero.src}
        alt={campaign.hero.alt}
        fill
        preload
        sizes="100vw"
        style={{ objectPosition: campaign.hero.focal }}
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
      <div className="absolute inset-0 bg-black/10" />

      <div className="relative mx-auto flex min-h-[500px] max-w-[1600px] items-center px-5 py-16 sm:min-h-[540px] sm:px-10 lg:min-h-[min(650px,72svh)] lg:px-16 xl:px-20">
        <div className="max-w-[34rem] text-white">
          <p className="text-label text-white/75">The new Baba edit</p>
          <h1 className="mt-6 max-w-[8ch] font-display text-[clamp(4rem,8.4vw,7.8rem)] leading-[0.86] tracking-[-0.045em]">
            Style.
            <br />
            <span className="italic">Your identity.</span>
          </h1>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/80 sm:text-base">
            A place to explore personal style, everyday pieces and new ways to wear them.
          </p>
          <Link
            href="/shop"
            className="group mt-8 inline-flex min-h-12 items-center gap-8 bg-white px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-bone"
          >
            Explore the collection
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <p className="mt-8 text-[0.62rem] uppercase tracking-[0.22em] text-white/60">
            Baba Clothing · Your style, Your identity.
          </p>
        </div>
      </div>
      <div className="absolute bottom-5 right-5 hidden text-[0.6rem] uppercase tracking-[0.22em] text-white/65 sm:block sm:bottom-7 sm:right-8">
        BABA / 001
      </div>
    </section>
  );
}
