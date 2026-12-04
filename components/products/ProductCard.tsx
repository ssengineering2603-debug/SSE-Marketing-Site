import Link from "next/link";
import { ProductFitment } from "@/components/products/ProductFitment";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { getCategory } from "@/data/categories";
import { formatYearRange } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/products";

/** Catalogue card used in results, the home rail and related products. */
export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const category = getCategory(product.category);
  const suffix = ` — ${product.valve_block}`;
  const title = product.name.endsWith(suffix) ? product.name.slice(0, -suffix.length) : product.name;

  const year = formatYearRange(product.year_from, product.year_to);

  return (
    <article
      className={cn("card-surface group relative flex min-w-0 flex-col overflow-hidden text-navy transition-shadow hover:shadow-md focus-within:ring-2 focus-within:ring-accent-dark", className)}
    >
      <MediaFrame
        images={product.images}
        alt={product.name}
        label={product.name}
        category={product.category}
        ratio="aspect-[4/3]"
        sizes="(min-width: 1440px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="border-b border-line bg-cream"
        imageClassName={cn("!transform-none p-3", product.image_background === "white" ? "!bg-white" : "!bg-cream")}
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-sm font-semibold text-muted">{category?.name ?? product.category}</p>
        <h3 className="heading-product">{title}</h3>
        <ProductFitment product={product} />
        <Link
          href={`/products/${product.slug}`}
          className="mt-auto flex items-center gap-2 border-t border-line pt-3 text-[0.9375rem] font-bold after:absolute after:inset-0 group-hover:underline"
        >
          View product details <ArrowRightIcon className="shrink-0" />
          <span className="sr-only">: {product.name}{year ? `, ${year}` : ""}</span>
        </Link>
      </div>
    </article>
  );
}
