import Image from "next/image";
import Link from "next/link";
import { CustomSpoolNote } from "@/components/home/CustomSpoolNote";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, DocumentIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCategoryCounts, products } from "@/lib/products";

export function ProductRange() {
  const categoryCounts = getCategoryCounts();

  return (
    <Section id="products">
      <Container>
        <SectionHeader
          label="The components"
          title="Precision parts for your machine"
          intro="Hydraulic spools and cylinders for backhoes and loaders, seal kits for valves and rams, and the specialised parts that keep machines working."
        />

        <CustomSpoolNote />
        <div className="mt-5 grid grid-cols-1 gap-5 min-[481px]:grid-cols-2 min-[1101px]:grid-cols-4 min-[761px]:grid-cols-3">
          {categoryCounts.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="card-surface group flex flex-col overflow-hidden text-navy transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-cream">
                <Image
                  src={category.image}
                  alt={category.slug === "spool-valves" ? "JCB 3DX Excavator Spool" : category.name}
                  fill
                  sizes="(min-width: 1101px) 25vw, (min-width: 761px) 33vw, (min-width: 481px) 50vw, 100vw"
                  className="object-contain p-3"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 px-[22px] pb-6 pt-[22px]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted">{category.index}</span>
                  <span className="rounded-full bg-sand px-2.5 py-[5px] text-[13px] font-semibold">
                    {category.count} {category.count === 1 ? "part" : "parts"}
                  </span>
                </div>
                <h3 className="text-[clamp(1.375rem,2vw,1.625rem)] font-bold leading-tight">{category.name}</h3>
                <p className="flex-1 text-base leading-relaxed text-slate">{category.description}</p>
                <span className="mt-2 inline-flex items-center gap-2 border-t border-line pt-3 text-base font-bold group-hover:underline">
                  Click here to view {category.name.toLowerCase()}
                  <ArrowRightIcon size={14} className="shrink-0" />
                </span>
              </div>
            </Link>
          ))}

          <div className="reveal flex min-h-[360px] flex-col justify-between gap-7 rounded-card bg-navy p-7 text-white">
            <div>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-accent text-navy">
                <DocumentIcon size={26} />
              </div>
              <h3 className="display mt-[22px] text-[28px] font-bold leading-none">
                The full product catalogue
              </h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-on-dark">
                {products.length} parts across spools, cylinders, seal kits and
                other spares. Confirm the right fitment with SSE.
              </p>
            </div>
            <ButtonLink href="/products" variant="light" size="sm" className="self-start">
              Browse the catalogue
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
