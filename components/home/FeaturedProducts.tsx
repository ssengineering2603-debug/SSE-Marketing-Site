"use client";

import Link from "next/link";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/ui/Icons";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatFitment } from "@/lib/format";
import type { Product } from "@/lib/products";

/** Dark band with the full catalogue in a horizontally scrolling rail. */
export function FeaturedProducts({ products }: { products: Product[] }) {
  const railRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    railRef.current?.scrollBy({ left: direction * 320, behavior: reduce ? "auto" : "smooth" });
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
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="catalog-card group flex shrink-0 basis-[300px] snap-start flex-col overflow-hidden rounded-card bg-white text-navy"
            >
              <MediaFrame
                images={product.images}
                alt={product.name}
                label={product.name}
                category={product.category}
                ratio="h-[360px]"
                sizes="300px"
              />
              <div className="flex flex-col gap-2 px-[22px] pb-6 pt-5">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">
                  {product.machine} · {product.spool_position}
                </span>
                <span className="display text-[22px] font-bold leading-[1.05]">{product.name}</span>
                <span className="text-sm leading-[1.45] text-[#4A5672]">{formatFitment(product)}</span>
                <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold">
                  Enquire <ArrowRightIcon size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <button
          type="button"
          aria-label="Scroll products left"
          aria-controls="catalogue-rail"
          onClick={() => scroll(-1)}
          className="absolute left-1 top-[180px] z-10 grid h-12 w-12 -translate-y-1/2 place-items-center overflow-hidden rounded-md bg-accent text-white shadow-lg ring-4 ring-navy transition-colors hover:bg-[#de6b0d] motion-reduce:transition-none"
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
          className="absolute right-1 top-[180px] z-10 grid h-12 w-12 -translate-y-1/2 place-items-center overflow-hidden rounded-md bg-accent text-white shadow-lg ring-4 ring-navy transition-colors hover:bg-[#de6b0d] motion-reduce:transition-none"
        >
          <span className="-rotate-90">
            <ChevronDownIcon size={30} strokeWidth={4} className="motion-safe:animate-[scroll-down_1.6s_ease-in-out_infinite]" />
          </span>
        </button>
      </Container>
    </section>
  );
}
