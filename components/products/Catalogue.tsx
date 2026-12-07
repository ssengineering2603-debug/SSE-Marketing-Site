"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ChevronDownIcon, CloseIcon, SearchIcon } from "@/components/ui/Icons";
import { PageHeader } from "@/components/ui/PageHeader";
import { categories, getCategory } from "@/data/categories";
import { buildProductsHref, filterProducts, PAGE_SIZE, type ProductFilters } from "@/lib/filters";
import { valveBlocks, type Product } from "@/lib/products";
import { site } from "@/lib/site";


function CataloguePages({ page, count, filters, label }: {
  page: number;
  count: number;
  filters: ProductFilters;
  label: string;
}) {
  if (count <= PAGE_SIZE) return null;
  const remaining = count - page * PAGE_SIZE;
  const linkClass = "inline-flex min-h-11 items-center rounded-full border border-control bg-white px-4 text-sm font-semibold text-navy hover:border-navy";

  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-2">
      {page > 1 && (
        <a rel="prev" className={linkClass} href={buildProductsHref(filters, {}, page - 1) + "#grid"}>
          ← Previous {PAGE_SIZE}
        </a>
      )}
      {remaining > 0 && (
        <a rel="next" className={linkClass} href={buildProductsHref(filters, {}, page + 1) + "#grid"}>
          Next {Math.min(PAGE_SIZE, remaining)} →
        </a>
      )}
    </nav>
  );
}

function PillSelect({
  id,
  label,
  value,
  allLabel,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string | undefined;
  allLabel: string;
  options: readonly string[];
  onChange: (value: string | undefined) => void;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block text-[0.9375rem] font-semibold">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value ?? ""}
          onChange={(event) => onChange(event.target.value || undefined)}
          className="select min-h-12 rounded-lg pl-4 pr-10 text-base font-semibold"
        >
          <option value="">{allLabel}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 -mt-2" />
      </div>
    </div>
  );
}

/**
 * Client-side catalogue: search, category tabs, machine/valve selects and a
 * quick-view panel. Filters mirror into the URL so results stay shareable.
 */
export function Catalogue({
  products,
  initialFilters,
  initialPage,
}: {
  products: Product[];
  initialFilters: ProductFilters;
  initialPage: number;
}) {
  const router = useRouter();
  const [filters, setFilters] = useState<ProductFilters>(initialFilters);

  const [requestedPage, setRequestedPage] = useState(initialPage);
  const results = useMemo(() => filterProducts(filters, products), [filters, products]);

  const page = Math.min(requestedPage, Math.max(1, Math.ceil(results.length / PAGE_SIZE)));
  const category = filters.category ? getCategory(filters.category) : undefined;
  const start = (page - 1) * PAGE_SIZE;
  const visible = results.slice(start, start + PAGE_SIZE);

  useEffect(() => {
    const href = buildProductsHref(filters, {}, page);
    if (`${window.location.pathname}${window.location.search}` === href) return;
    const timer = window.setTimeout(() => router.replace(href, { scroll: false }), 180);
    return () => window.clearTimeout(timer);
  }, [filters, page, router]);

  const update = (patch: Partial<ProductFilters>) => {
    setRequestedPage(1);
    setFilters(value => ({ ...value, ...patch }));
  };

  const clearFilters = () => {
    setRequestedPage(1);
    setFilters({});
  };

  const tabs = [
    { slug: undefined, label: "All parts", count: products.length },
    ...categories.map((category) => ({
      slug: category.slug,
      label: category.name,
      count: products.filter((item) => item.category === category.slug).length,
    })),
  ];

  return (
    <>
      <PageHeader
        title={category?.name ?? "Product catalogue"}
        intro={category?.description ?? "Every spool, seal kit and spare in the SSE range — filter by component, machine and valve block, then open a part for full fitment details."}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Product catalogue", href: category ? "/products" : undefined },
          ...(category ? [{ label: category.name }] : []),
        ]}
      >
        <div className="mt-8 max-w-2xl">
          <label htmlFor="catalogue-search" className="mb-2 block text-base font-semibold">
            Search parts
          </label>
          <div className="relative">
            <SearchIcon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id="catalogue-search"
              type="search"
              value={filters.q ?? ""}
              onChange={(event) => update({ q: event.target.value || undefined })}
              placeholder="Part, machine or model"
              className="form-control w-full pl-12"
            />
          </div>
        </div>
      </PageHeader>

      <div className="border-b border-line bg-cream">
        <Container className="grid gap-5 py-6">
          <div role="group" aria-label="Product category" className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <Link
                key={tab.label}
                href={buildProductsHref(filters, { category: tab.slug })}
                scroll={false}
                prefetch={false}
                aria-current={filters.category === tab.slug ? "page" : undefined}
                className="ftab"
              >
                {tab.label}
                <span className="ftab-count">{tab.count}</span>
              </Link>
            ))}
          </div>
          <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,13rem)_minmax(0,13rem)_auto]">
            <PillSelect
              id="catalogue-machine"
              label="Machine"
              value={filters.machine}
              allLabel="All machines"
              options={site.machines}
              onChange={(machine) => update({ machine })}
            />
            <PillSelect
              id="catalogue-valve"
              label="Valve block"
              value={filters.valve}
              allLabel="All valve blocks"
              options={valveBlocks}
              onChange={(valve) => update({ valve })}
            />
            {Object.values(filters).some(Boolean) ? (
              <Button type="button" variant="line" size="sm" className="justify-self-start" onClick={clearFilters}>
                Clear filters
              </Button>
            ) : null}
          </div>
        </Container>
      </div>

      <section id="grid" className="scroll-mt-24 pb-[clamp(80px,9vw,120px)] pt-10">
        <Container>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="display heading-section">
              {category ? "Matching parts" : "All parts"}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
              {filters.year ? (
                <button
                  type="button"
                  onClick={() => update({ year: undefined })}
                  aria-label={`Remove year ${filters.year} filter`}
                  className="inline-flex min-h-9 items-center gap-2 rounded-full border border-navy/[0.18] bg-white px-3.5 font-semibold text-navy hover:border-navy"
                >
                  Year {filters.year}
                  <CloseIcon size={14} />
                </button>
              ) : null}
              <span aria-live="polite" className="text-base font-semibold">
                Showing <strong className="text-navy">{visible.length ? `${start + 1}–${start + visible.length}` : "0"}</strong> of {results.length} parts
              </span>
              <CataloguePages page={page} count={results.length} filters={filters} label="Pages above results" />
            </div>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 min-[1440px]:grid-cols-4">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3.5 rounded-3xl border-[1.5px] border-dashed border-navy/20 bg-white px-6 py-[72px] text-center">
              <p className="display text-[28px] font-extrabold">No parts match those filters.</p>
              <p className="max-w-[44ch] text-[15px] text-slate">
                Try another machine or valve block — or send us a photo of the
                part and we will find it.
              </p>
              <Button type="button" variant="dark" size="sm" onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          )}
          {results.length > PAGE_SIZE && (
            <div className="mt-8 flex justify-center">
              <CataloguePages page={page} count={results.length} filters={filters} label="Pages below results" />
            </div>
          )}
        </Container>
      </section>

    </>
  );
}
