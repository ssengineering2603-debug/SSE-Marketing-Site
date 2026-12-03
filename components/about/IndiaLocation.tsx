import Image from "next/image";
import { site } from "@/lib/site";

export function IndiaLocation() {
  return (
    <section className="overflow-hidden rounded-panel border border-line bg-white shadow-sm">
      <a
        href={site.mapsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${site.address.full} in Google Maps`}
        className="group block"
      >
        <div className="relative aspect-[5/6] overflow-hidden bg-[#173b3a]">
          <div className="absolute inset-[6%]">
            <Image
              src="/images/india-satellite.webp"
              alt="Satellite-derived terrain view of India with SSE marked near Ballabgarh, Haryana"
              fill
              sizes="(max-width: 640px) 90vw, 30vw"
              className="object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="absolute flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white bg-accent shadow-[0_0_0_5px_rgba(255,128,26,0.22)]"
              style={{ left: "34%", top: "29%" }}
            >
              <span className="size-1.5 rounded-full bg-navy" />
            </span>
            <span
              aria-hidden="true"
              className="absolute rounded-full bg-navy px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow"
              style={{ left: "38%", top: "26%" }}
            >
              SSE
            </span>
          </div>
        </div>
      </a>

      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
          Our location
        </p>
        <p className="mt-2 font-bold text-navy">
          {site.address.locality}, {site.address.region}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate">
          {site.address.full}
        </p>
        <a
          href={site.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-dark"
        >
          Get directions <span aria-hidden="true">→</span>
        </a>
        <p className="mt-3 text-[10px] leading-relaxed text-muted">
          Satellite imagery:{" "}
          <a
            href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            NASA Blue Marble Next Generation
          </a>{" "}
          (July 2004 composite).
        </p>
        <p className="mt-2 text-[10px] leading-relaxed text-muted">
          India outline adapted from Thryduulf, via{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:India_outline.svg"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            Wikimedia Commons
          </a>
          {" · "}
          <a
            href="https://creativecommons.org/licenses/by-sa/3.0/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            CC BY-SA 3.0
          </a>
        </p>
      </div>
    </section>
  );
}
