import type { Metadata } from "next";
import Link from "next/link";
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

const brandValues = [
  { number: "01", title: "Everyday pieces", detail: "Made for your daily rotation" },
  { number: "02", title: "Your expression", detail: "Style it your own way" },
  { number: "03", title: "The new edit", detail: "Explore the latest selection" },
  { number: "04", title: "Baba identity", detail: "Your style, Your identity." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-label="Baba Clothing highlights" className="border-b border-ink/10 bg-white">
        <Container className="grid grid-cols-2 divide-y divide-ink/10 py-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:py-7">
          {brandValues.map((item) => (
            <div key={item.number} className="flex gap-3 px-2 py-4 sm:px-5 lg:px-8">
              <span className="pt-0.5 text-[0.6rem] tracking-[0.16em] text-ink/40">{item.number}</span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em]">{item.title}</p>
                <p className="mt-1 text-xs text-ink/55">{item.detail}</p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Trending now"
            title="New arrivals"
            action={{ label: "View all pieces", href: "/shop" }}
          />
          <div className="mt-9">
            <ProductGrid products={products.slice(0, 6)} preloadCount={2} />
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink/55">
            Concept preview: product names, imagery and prices are illustrative, not confirmed Baba Clothing inventory.
          </p>
        </Container>
      </section>

      <CampaignSplit />
      <Collections />

      <section className="border-y border-ink/10 bg-bone">
        <Container className="py-14 text-center sm:py-20">
          <p className="text-label text-ink/55">Baba Clothing</p>
          <h2 className="mx-auto mt-5 max-w-[18ch] text-display text-[clamp(2.5rem,6vw,5rem)]">
            Your style, <span className="italic">Your identity.</span>
          </h2>
          <Link
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-7 inline-flex items-center gap-2 border-b border-ink pb-1 text-label"
          >
            Follow Baba on Instagram <span aria-hidden="true">↗</span>
          </Link>
        </Container>
      </section>
    </>
  );
}
