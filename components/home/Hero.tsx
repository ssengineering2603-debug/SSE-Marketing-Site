import { getImageProps, type StaticImageData } from "next/image";
import caseDesktop from "@/assets/images/hero/case-desktop.jpg";
import caseMobile from "@/assets/images/hero/case-mobile.jpg";
import jcbDesktop from "@/assets/images/hero/jcb-xcmg-desktop.jpg";
import jcbMobile from "@/assets/images/hero/jcb-xcmg-mobile.jpg";
import weldingDesktop from "@/assets/images/hero/welding-desktop.jpg";
import weldingMobile from "@/assets/images/hero/welding-mobile.jpg";
import { HeroStage, type HeroSlide } from "@/components/home/HeroSlideshow";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

function source(image: StaticImageData, alt: string, maxWidth: number) {
  const width = Math.min(maxWidth, image.width);
  const height = Math.round((image.height / image.width) * width);
  const { props } = getImageProps({ src: image, alt, sizes: "100vw", quality: 76, width, height });
  return { src: props.src, srcSet: props.srcSet, width, height };
}

function slide(
  desktop: StaticImageData,
  mobile: StaticImageData | null,
  alt: string,
  caption: string,
): HeroSlide {
  return {
    desktop: source(desktop, alt, 2400),
    mobile: mobile ? source(mobile, alt, 1200) : undefined,
    alt,
    caption,
  };
}

export function Hero() {
  const slides = [
    slide(caseDesktop, caseMobile, "CASE CX210B excavator on a construction site", "Excavators · Caterpillar, L&T, Mahindra"),
    slide(weldingDesktop, weldingMobile, "Welder in a protective mask working in an engineering workshop", "Workshop · precision engineering"),
    slide(jcbDesktop, jcbMobile, "JCB and XCMG crawler excavators side by side", "Crawler excavators · on-site spares"),
  ];
  const first = slides[0];

  return (
    <>
      {first.mobile ? (
        <link
          rel="preload"
          as="image"
          href={first.mobile.src}
          imageSrcSet={first.mobile.srcSet}
          imageSizes="100vw"
          fetchPriority="high"
          media="(max-width: 767px)"
        />
      ) : null}
      <link
        rel="preload"
        as="image"
        href={first.desktop.src}
        imageSrcSet={first.desktop.srcSet}
        imageSizes="100vw"
        fetchPriority="high"
        media="(min-width: 768px)"
      />
      <HeroStage
        slides={slides}
      >
        <h1 className="display text-shadow-hero text-[clamp(38px,4.4vw,72px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
          Precision engineering.
          <br />
          <span className="text-accent">Reliable performance.</span>
        </h1>
        <p className="text-shadow-hero mt-6 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/80 before:h-px before:w-6 before:bg-accent after:h-px after:w-6 after:bg-accent">
          Manufacturer &amp; supplier · {site.address.locality}
        </p>
        <p className="text-shadow-hero mx-auto mt-5 max-w-[44ch] text-[clamp(15px,1.05vw,17px)] leading-[1.65] text-white/[0.82]">
          Precision-engineered hydraulic spools, seal kits &amp; aftermarket spares
          for backhoe loaders &amp; excavators. Reliable performance. Uncompromising quality.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="#finder" variant="light">
            Find your spool
          </ButtonLink>
          <ButtonLink href="/quote" variant="ghost">
            Get a quote
          </ButtonLink>
        </div>
        <a
          href="#products"
          className="group mt-6 inline-flex max-w-[34ch] items-center gap-3 rounded-full border border-white/25 bg-white/5 py-2 pl-5 pr-2 text-left text-sm font-bold leading-relaxed text-white backdrop-blur-sm transition-colors duration-300 hover:border-accent hover:bg-white/10 focus-visible:border-accent motion-reduce:transition-none"
        >
          <span>Scroll down for product catalogue and enquiry</span>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-navy transition-shadow duration-300 group-hover:shadow-[0_0_20px_rgba(245,130,31,0.45)] group-focus-visible:shadow-[0_0_20px_rgba(245,130,31,0.45)] motion-reduce:transition-none">
            <span className="motion-safe:animate-bounce motion-safe:[animation-duration:1.8s]">
              <ArrowRightIcon size={22} className="rotate-90" />
            </span>
          </span>
        </a>
      </HeroStage>
    </>
  );
}
