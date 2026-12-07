import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { mailHref, telHrefFor, whatsappHref } from "@/lib/links";
import { products, getProductBySlug } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { formatFitment } from "@/lib/format";
import { getCategoryName } from "@/data/categories";

const catalogue = products.map(product => ({
  slug: product.slug, name: product.name, number: product.part_number,
  fitment: formatFitment(product), category: getCategoryName(product.category), image: product.images[0],
}));

export const metadata: Metadata = pageMetadata({
  title: "Request a Quote for Earthmoving Spare Parts",
  description:
    "Request a price for spool valves, seal kits and hydraulic spares. Share the machine, part number and quantity for a fitment check.",
  path: "/quote",
});

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string | string[] }>;
}) {
  const params = await searchParams;
  const slug = Array.isArray(params.product)
    ? params.product[0]
    : params.product;
  const product = slug ? getProductBySlug(slug) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Request a quote"
        title="Request a parts quote."
        intro="Choose parts from the catalogue or describe a custom part. We’ll confirm fitment, price and availability."
      />

      <Container className="py-10 md:py-14">
        <div className="grid grid-cols-4 gap-x-4 gap-y-12 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-4 min-w-0 md:col-span-8 lg:col-span-8">
            <QuoteForm key={product?.slug ?? "general"} catalogue={catalogue} initialSlug={product?.slug} />
          </div>

          <aside className="col-span-4 lg:col-span-4 lg:self-start lg:pl-6">
            <div className="border-t border-navy/20 pt-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                Prefer to talk?
              </p>
              <div className="mt-4 space-y-3 text-sm">
                {site.phoneNumbers.map((phone) => (
                  <p key={phone}>
                    <a
                      href={telHrefFor(phone)}
                      className="inline-flex min-h-8 items-center hover:text-slate"
                    >
                      {phone}
                    </a>
                  </p>
                ))}
                <p>
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-8 items-center hover:text-slate"
                  >
                    WhatsApp
                  </a>
                </p>
                {site.emails.map((email) => (
                  <p key={email}>
                    <a
                      href={mailHref("Quote request", email)}
                      className="inline-flex min-h-8 items-center break-all hover:text-slate"
                    >
                      {email}
                    </a>
                  </p>
                ))}
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  {site.hours}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-navy/20 pt-4">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">
                What to include
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-4 text-base leading-relaxed text-slate marker:text-accent">
                <li>Machine model and year.</li>
                <li>Valve block make: Husco, Hydra Control or Walvoil.</li>
                <li>The old part number, if available. You can send photos by WhatsApp.</li>
                <li>Quantity and pack size, if known.</li>
              </ul>
            </div>

            <p className="mt-8 text-xs font-bold uppercase leading-relaxed tracking-[0.14em] text-muted">
              Dispatch from Faridabad
              <br />
              Dealer and bulk rates available
            </p>
          </aside>
        </div>
      </Container>
    </>
  );
}
