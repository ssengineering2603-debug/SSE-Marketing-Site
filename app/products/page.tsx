import type { Metadata } from "next";
import { Catalogue } from "@/components/products/Catalogue";
import { parseProductFilters, type SearchParams } from "@/lib/filters";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Spool Valves, Seal Kits & Hydraulic Spares",
  description:
    "Browse spool valves, slew and hydraulic cylinders, ram cylinder seals, seal kits and machinery spares. Confirm machine compatibility, dimensions and availability with SSE.",
  path: "/products",
});

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const filters = parseProductFilters(params);
  const requestedPage = Number(Array.isArray(params.page) ? params.page[0] : params.page);
  const initialPage = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  return <Catalogue products={products} initialFilters={filters} initialPage={initialPage} />;
}
