import Link from "next/link";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { getCategoryName } from "@/data/categories";
import { ProductFitment } from "@/components/products/ProductFitment";
import { productWhatsappHref, quoteHref } from "@/lib/links";
import { getPartType, getSpecRows } from "@/lib/product-content";
import { getProductBySlug, type Product } from "@/lib/products";

/**
 * Product page panel: photo gallery on the left; name, fitment, enquiry
 * buttons, short description and specifications on the right.
 */
export function ProductDetail({ product, priority = false }: { product: Product; priority?: boolean }) {
  const specs = getSpecRows(product);
  const otherKit = product.other_kit_slug && getProductBySlug(product.other_kit_slug);

  return (
    <div className="rise-in grid w-full grid-cols-1 gap-8 text-navy lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
      <div className="min-w-0">
        <ProductGallery images={product.images} labels={product.image_labels} alt={product.name} priority={priority} />
        {product.image_note ? (
          <p className="mt-3 text-sm leading-relaxed text-muted">{product.image_note}</p>
        ) : null}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-semibold text-muted">
          {getCategoryName(product.category)} · {getPartType(product)}
        </p>
        <h1 className="heading-page mt-2 [overflow-wrap:anywhere]">{product.name}</h1>
        <p className="mt-3 text-base text-slate">
          Part number: <strong className="font-mono font-bold text-navy">{product.part_number || "Confirmed on enquiry"}</strong>
        </p>
        <section className="mt-5 rounded-card border border-line bg-white p-5">
          <h2 className="heading-subsection mb-3">Compatibility</h2>
          <ProductFitment product={product} />
        </section>

        <div className="mt-6 grid gap-3 border-t border-navy/10 pt-6 xl:grid-cols-2">
          <ButtonLink
            href={productWhatsappHref(product.part_number, product.name)}
            variant="whatsapp"
            className="w-full"
          >
            Enquire on WhatsApp
          </ButtonLink>
          <ButtonLink href={quoteHref(product.slug)} variant="dark" className="w-full justify-between">
            Request a quote
          </ButtonLink>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-muted">
          {[
            "Fitment confirmed before dispatch",
            ...(product.pack_size ? [`Supplied as ${product.pack_size}`] : []),
            "Dealer & bulk rates",
          ].map((point) => (
            <li key={point} className="flex items-center gap-1.5">
              <CheckIcon size={13} strokeWidth={2.4} className="text-slate" />
              {point}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-base leading-relaxed text-slate">
          {product.description}{" "}
          <a href="#description" className="font-semibold text-navy underline decoration-accent-dark decoration-2 underline-offset-4 hover:text-accent-dark">
            Read more
          </a>
        </p>

        {otherKit ? (
          <Link href={`/products/${otherKit.slug}`} className="mt-3 inline-block font-semibold text-navy underline decoration-accent-dark underline-offset-4">
            View the {otherKit.spool_position.toLowerCase()} wiper seal kit
          </Link>
        ) : null}

        <h2 className="heading-subsection mt-7 border-b border-line pb-3">Specifications</h2>
        <dl className="mt-1">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="grid gap-1 border-b border-line py-3 text-base [overflow-wrap:anywhere] sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4"
            >
              <dt className="font-medium text-slate">{spec.label}</dt>
              <dd className="font-bold">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
