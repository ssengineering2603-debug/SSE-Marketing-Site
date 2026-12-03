"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Product } from "@/lib/products";

/** Dark band with the full catalogue in a horizontally scrolling rail. */
export function FeaturedProducts({ products }: { products: Product[] }) {
  const railRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    railRef.current?.scrollBy({ left: direction * ((railRef.current?.firstElementChild?.clientWidth ?? 300) + 20), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="featured" className="on-dark scroll-mt-24 bg-navy py-[clamp(80px,9vw,128px)] text-white">
      <Container>
        <SectionHeader
          tone="dark"
          label="From the catalogue"
          title={
            <>
              The full <span className="text-accent">catalogue.</span>
            </>
          }
          intro={`${products.length} products. Use the arrows or swipe to browse.`}
        />
      </Container>

      <Container className="relative mt-12">
        <div
          id="catalogue-rail"
          ref={railRef}
          role="region"
          aria-label="Full product catalogue"
          tabIndex={0}
          className="no-scrollbar flex snap-x snap-mandatory scroll-pl-1 gap-5 overflow-x-auto pb-2"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} className="shrink-0 basis-[min(300px,100%)] snap-start" />
          ))}
        </div>
        <button
          type="button"
          aria-label="Scroll products left"
          aria-controls="catalogue-rail"
          onClick={() => scroll(-1)}
          className="absolute left-1 top-28 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center overflow-hidden rounded-md bg-accent text-white shadow-lg ring-4 ring-navy transition-colors hover:bg-[#de6b0d] motion-reduce:transition-none"
        >
          <span className="rotate-90">
            <ChevronDownIcon size={30} strokeWidth={4} className="motion-safe:animate-[scroll-down_1.6s_ease-in-out_infinite]" />
          </span>
        </button>
        <button
          type="button"
          aria-label="Scroll products right"
          aria-controls="catalogue-rail"
          onClick={() => scroll(1)}
          className="absolute right-1 top-28 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center overflow-hidden rounded-md bg-accent text-white shadow-lg ring-4 ring-navy transition-colors hover:bg-[#de6b0d] motion-reduce:transition-none"
        >
          <span className="-rotate-90">
            <ChevronDownIcon size={30} strokeWidth={4} className="motion-safe:animate-[scroll-down_1.6s_ease-in-out_infinite]" />
          </span>
        </button>
      </Container>
    </section>
  );
}
