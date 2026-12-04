import Image from "next/image";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

export function IndiaLocation() {
  return (
    <section aria-labelledby="workshop-location" className="grid min-w-0 overflow-hidden rounded-panel border border-line bg-white sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:flex lg:flex-col">
      <a
        href={site.mapsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${site.address.full} in Google Maps`}
        className="relative grid min-h-44 place-items-center border-b border-line bg-sand bg-[linear-gradient(to_right,theme(colors.navy/6%)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.navy/6%)_1px,transparent_1px)] bg-[size:26px_26px] focus-visible:-outline-offset-4 sm:border-b-0 sm:border-r lg:flex-1 lg:border-b lg:border-r-0"
      >
        <div className="relative my-4 aspect-[667/777] h-40 sm:h-44 lg:h-40 xl:h-48">
          <Image src="/images/india-satellite.webp" alt="" fill sizes="180px" className="object-contain" />
          <span aria-hidden="true" className="absolute left-[34%] top-[29%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent ring-4 ring-accent/30" />
          <span aria-hidden="true" className="absolute left-[40%] top-[29%] -translate-y-1/2 rounded bg-navy px-2 py-1 text-[10px] font-bold tracking-wide text-white">SSE</span>
        </div>
      </a>
      <div className="p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-muted">Workshop location</p>
        <h3 id="workshop-location" className="display mt-1.5 text-[clamp(1.55rem,2.2vw,2rem)] font-bold leading-tight text-navy">
          {site.address.locality}, {site.address.region}
        </h3>
        <address className="mt-2 text-sm not-italic leading-relaxed text-slate">
          {site.address.streetAddress}<br />Faridabad, {site.address.region} {site.address.postalCode}, India
        </address>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-x-3 border-t border-line pt-2">
          <ArrowLink href={site.directionsUrl} className="min-h-11 whitespace-nowrap">Get directions</ArrowLink>
          <details className="group text-xs text-muted open:basis-full">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 hover:text-navy">
              Map credits <ChevronDownIcon size={12} className="group-open:rotate-180" />
            </summary>
            <p className="pb-1 leading-relaxed">
              Satellite imagery from <a href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/" target="_blank" rel="noreferrer" className="underline">NASA Blue Marble Next Generation</a>, July 2004.
              {" "}India outline adapted from <a href="https://commons.wikimedia.org/wiki/File:India_outline.svg" target="_blank" rel="noreferrer" className="underline">Thryduulf via Wikimedia Commons</a>
              {" "}under <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer" className="underline">CC BY-SA 3.0</a>.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
