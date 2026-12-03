import { formatYearRange } from "@/lib/format";
import { getPartType } from "@/lib/product-content";
import type { Product } from "@/lib/products";

export function ProductFitment({ product }: { product: Product }) {
  const year = formatYearRange(product.year_from, product.year_to);
  const rows = [
    { label: "Model year", value: year },
    { label: "Machine", value: [product.machine, product.model].filter((value) => value && value !== "—").join(" ") },
    { label: "Valve block", value: product.valve_block },
    { label: "Part type", value: getPartType(product) },
    { label: "Application", value: product.spool_position },
    { label: "Pack size", value: product.pack_size },
  ];

  return (
    <dl className="grid gap-1.5 text-base leading-normal">
      {rows.filter(({ value }) => value && value !== "—").map(({ label, value }) => (
        <div key={label} className="flex flex-wrap items-baseline gap-x-2 [overflow-wrap:anywhere]">
          <dt className="font-medium text-slate">{label}:</dt>
          <dd className={label === "Model year" ? "rounded-md bg-sand px-2 py-0.5 font-bold text-accent-dark" : "font-bold text-navy"}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
