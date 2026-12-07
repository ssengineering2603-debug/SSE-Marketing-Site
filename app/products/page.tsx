import type { Metadata } from "next";
import { Catalogue } from "@/components/products/Catalogue";
import { getCategory } from "@/data/categories";
import { buildProductsHref, cataloguePage, filterProducts, parseProductFilters, type SearchParams } from "@/lib/filters";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

type Props = { searchParams: Promise<SearchParams> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const filters = parseProductFilters(params);
  const category = getCategory(filters.category ?? "");
  const isFacet = Boolean(filters.q || filters.machine || filters.year || filters.valve);
  const page = isFacet ? 1 : cataloguePage(params, filterProducts(filters).length);
  const title = category ? `${category.name} Catalogue` : "Spool Valves, Seal Kits & Hydraulic Spares";
  const description = category?.description ??
    "Browse earthmoving spare parts for backhoe loaders and excavators. Find hydraulic spools, cylinders and seal kits by machine, model and valve block.";

  return pageMetadata({
    title: page > 1 ? `${title} | Page ${page}` : title,
    description: page > 1 ? `Page ${page} of the ${category?.name ?? "earthmoving spare parts"} catalogue. ${description}` : description,
    path: buildProductsHref({ category: category?.slug }, {}, page),
    image: category?.image,
    noIndex: isFacet,
  });
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const filters = parseProductFilters(params);
  const page = cataloguePage(params, filterProducts(filters).length);

  return <Catalogue key={filters.category ?? "all"} products={products} initialFilters={filters} initialPage={page} />;
}
