import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductGrid } from "@/components/product-card";
import { Hero } from "@/components/home/hero";
import {
  CampaignSplit,
  Collections,
  LookbookGrid,
  SloganMarquee,
  SocialStrip,
  Statement,
} from "@/components/home/sections";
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
      <SloganMarquee />
      <Collections />

      <section className="border-t border-ink/10 py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="The edit"
            title="Selected pieces"
            action={{ label: "Explore all pieces", href: "/shop" }}
          />
          <div className="mt-10">
            <ProductGrid products={featuredProducts} preloadCount={2} />
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink/55">
            Product names, imagery and prices shown in this concept are illustrative and are not
            confirmed Baba Clothing inventory.
          </p>
        </Container>
      </section>

      <CampaignSplit />
      <LookbookGrid />
      <Statement />
      <SocialStrip />
    </>
  );
}
