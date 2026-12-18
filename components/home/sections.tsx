import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { campaign } from "@/lib/media";
import { collections as allCollections } from "@/lib/collections";

const homeCollectionSlugs = ["essentials", "denim", "outerwear", "accessories"] as const;

const homeCollections = homeCollectionSlugs
  .map((slug) => allCollections.find((collection) => collection.slug === slug))
  .filter((collection) => collection !== undefined);

export function Collections() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Find your look"
          title="Shop by collection"
          action={{ label: "View all collections", href: "/collections" }}
        />
        <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-5">
          {homeCollections.map((collection, index) => (
            <li key={collection.slug}>
              <Reveal delay={index * 0.05}>
                <Link href={`/collections/${collection.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-bone">
                    <Image
                      src={collection.image.src}
                      alt={collection.image.alt}
                      fill
                      sizes="(min-width: 640px) 25vw, 50vw"
                      style={{ objectPosition: collection.image.focal }}
                      className="photo object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 to-transparent px-4 pb-4 pt-12 text-white">
                      <span className="text-sm font-medium">{collection.label}</span>
                      <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-ink/55">{collection.blurb}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function CampaignSplit() {
  return (
    <section className="py-6 sm:py-8">
      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <Link href="/shop" className="group relative block min-h-[260px] overflow-hidden bg-bone sm:aspect-[1.65]">
              <Image
                src={campaign.lookbook[1].src}
                alt={campaign.lookbook[1].alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                style={{ objectPosition: campaign.lookbook[1].focal }}
                className="photo object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 max-w-[75%] text-white sm:bottom-8 sm:left-8">
                <p className="text-label text-white/75">The everyday edit</p>
                <h2 className="mt-3 text-display text-4xl sm:text-5xl">Make it yours.</h2>
                <span className="mt-5 inline-flex items-center gap-2 border-b border-white/70 pb-1 text-label">
                  Explore the edit <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.07}>
            <Link href="/collections" className="group relative block min-h-[260px] overflow-hidden bg-charcoal sm:aspect-[1.65]">
              <Image
                src={campaign.store.src}
                alt={campaign.store.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                style={{ objectPosition: campaign.store.focal }}
                className="photo object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 max-w-[75%] text-white sm:bottom-8 sm:left-8">
                <p className="text-label text-white/75">Baba Clothing</p>
                <h2 className="mt-3 text-display text-4xl sm:text-5xl">Wear your identity.</h2>
                <span className="mt-5 inline-flex items-center gap-2 border-b border-white/70 pb-1 text-label">
                  Discover more <ArrowUpRight className="size-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
