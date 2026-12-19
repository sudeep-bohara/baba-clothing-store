import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Shapes, Shirt, Fingerprint } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/product-card";
import { Hero } from "@/components/home/hero";
import { CampaignSplit, Collections } from "@/components/home/sections";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} — ${site.slogan}`,
  description: site.description,
  path: "/",
});

const brandNotes = [
  { icon: Fingerprint, number: "01", title: "Personal style", detail: "Make the look your own." },
  { icon: Shirt, number: "02", title: "Everyday edit", detail: "Explore the sample collection." },
  { icon: Shapes, number: "03", title: "Find your look", detail: "Move between styles and pieces." },
  { icon: Sparkles, number: "04", title: "Baba identity", detail: "Your style, Your identity." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-label="Baba Clothing brand notes" className="border-b border-ink/10 bg-bone">
        <Container className="grid grid-cols-2 sm:grid-cols-4">
          {brandNotes.map(({ icon: Icon, number, title, detail }, index) => (
            <div
              key={number}
              className={`flex min-h-[112px] items-center gap-3 border-ink/10 px-3 py-5 sm:min-h-[118px] sm:gap-4 sm:px-5 lg:px-8 ${index > 0 ? "border-l" : ""} ${index > 1 ? "border-t sm:border-t-0" : ""}`}
            >
              <Icon className="size-5 shrink-0 text-ink/70" strokeWidth={1.35} aria-hidden="true" />
              <div>
                <p className="text-[0.62rem] uppercase tracking-[0.16em] text-ink/45">{number}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em]">{title}</p>
                <p className="mt-1 text-[0.7rem] leading-relaxed text-ink/60">{detail}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-[#faf9f7] py-14 sm:py-18 lg:py-20">
        <Container>
          <div className="text-center">
            <p className="text-label text-ink/55">Trending now</p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-none tracking-[-0.025em]">
              New arrivals
            </h2>
            <p className="mt-3 text-sm text-ink/55">A first look at the Baba edit.</p>
          </div>
          <div className="mt-8 sm:mt-10">
            <ProductGrid products={products.slice(0, 6)} preloadCount={2} />
          </div>
          <div className="mt-7 flex flex-col items-start justify-between gap-3 border-t border-ink/10 pt-4 sm:flex-row sm:items-center">
            <p className="max-w-xl text-xs leading-relaxed text-ink/55">
              Concept preview: product names, images and prices are illustrative and are not confirmed Baba Clothing inventory or pricing.
            </p>
            <Link href="/shop" className="inline-flex shrink-0 items-center gap-2 text-label text-ink transition-opacity hover:opacity-60">
              View all pieces <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <CampaignSplit />
      <Collections />

      <section className="border-y border-ink/10 bg-bone">
        <Container className="py-16 text-center sm:py-20 lg:py-24">
          <p className="text-label text-ink/55">Baba Clothing</p>
          <h2 className="mx-auto mt-5 max-w-[16ch] font-display text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.9] tracking-[-0.035em]">
            Your style, <span className="italic">Your identity.</span>
          </h2>
          <Link
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-2 text-label"
          >
            Follow Baba on Instagram <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </Container>
      </section>
    </>
  );
}
