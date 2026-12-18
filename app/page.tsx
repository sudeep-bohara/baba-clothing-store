import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/product-card";
import { Hero } from "@/components/home/hero";
import { CampaignSplit, Collections } from "@/components/home/sections";
import { featuredProducts } from "@/lib/products";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${site.name} — ${site.slogan}`,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Trending now"
            title="The latest edit"
            action={{ label: "View all pieces", href: "/shop" }}
          />
          <div className="mt-9">
            <ProductGrid products={featuredProducts} preloadCount={2} />
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink/55">
            Product names, imagery and prices shown in this concept are illustrative and are not
            confirmed Baba Clothing inventory.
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
          <a
            href="https://www.instagram.com/babaclothing.np/"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-7 inline-flex items-center gap-2 border-b border-ink pb-1 text-label"
          >
            Follow Baba on Instagram <span aria-hidden="true">↗</span>
          </a>
        </Container>
      </section>
    </>
  );
}
