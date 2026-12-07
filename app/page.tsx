import type { Metadata } from "next";
import { WorkshopFilm } from "@/components/about/WorkshopFilm";
import { About } from "@/components/home/About";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { Coverage } from "@/components/home/Coverage";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { ProductRange } from "@/components/home/ProductRange";
import { Quality } from "@/components/home/Quality";
import { Container } from "@/components/ui/Container";
import { pageMetadata } from "@/lib/seo";
import { products } from "@/lib/products";

const title =
  "JCB & Earthmoving Spare Parts | Hydraulic Spools & Seal Kits – SSE";

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description: "SSE manufactures and supplies JCB-compatible earthmoving spare parts, hydraulic spools, seal kits and aftermarket components for excavators and backhoe loaders across India.",
    path: "/",
  }),
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <section id="workshop" aria-labelledby="workshop-title" className="scroll-mt-24 bg-white py-8 md:py-12">
        <Container>
          <div className="mx-auto lg:w-[calc((100%_-_1.25rem)*2/3)]">
            <WorkshopFilm />
          </div>
        </Container>
      </section>
      <ProductRange />
      <FeaturedProducts products={products} />
      <BrandMarquee />
      <Quality />
      <Coverage />
    </>
  );
}
