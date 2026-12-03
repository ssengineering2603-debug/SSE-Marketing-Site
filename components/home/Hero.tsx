import { getImageProps, type StaticImageData } from "next/image";
import backhoeDesktop from "@/assets/images/hero/jcb-3dx-super-desktop.jpg";
import caseDesktop from "@/assets/images/hero/case-desktop.jpg";
import jcbDesktop from "@/assets/images/hero/jcb-xcmg-desktop.jpg";
import weldingDesktop from "@/assets/images/hero/welding-desktop.jpg";
import { HeroStage, type HeroSlide } from "@/components/home/HeroSlideshow";
import { ButtonLink } from "@/components/ui/Button";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

function source(image: StaticImageData, alt: string, maxWidth: number) {
  const width = Math.min(maxWidth, image.width);
  const height = Math.round((image.height / image.width) * width);
  const { props } = getImageProps({ src: image, alt, sizes: "100vw", quality: 76, width, height });
  return { src: props.src, srcSet: props.srcSet, width, height };
}

function slide(
  desktop: StaticImageData,
  alt: string,
  caption: string,
): HeroSlide {
  return {
    desktop: source(desktop, alt, 2400),
    alt,
    caption,
  };
}

export function Hero() {
  const slides = [
    slide(backhoeDesktop, "JCB 3DX Super backhoe loader with front bucket and rear digging arm", "Backhoe loaders · JCB 3DX Super"),
    slide(caseDesktop, "CASE CX210B excavator on a construction site", "Excavators · Caterpillar, L&T, Mahindra"),
    slide(weldingDesktop, "Welder in a protective mask working in an engineering workshop", "Workshop · precision engineering"),
    slide(jcbDesktop, "JCB and XCMG crawler excavators side by side", "Crawler excavators · on-site spares"),
  ];
  const first = slides[0];

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={first.desktop.src}
        imageSrcSet={first.desktop.srcSet}
        imageSizes="100vw"
        fetchPriority="high"
      />
      <HeroStage
        slides={slides}
      >
        <h1 className="display heading-hero">
          Precision engineering.
          <br />
          <span className="text-accent-dark md:text-accent">Reliable performance.</span>
        </h1>
        <p className="mt-4 flex items-center gap-3 text-sm font-semibold text-slate md:text-on-dark before:h-px before:w-6 before:shrink-0 before:bg-accent after:h-px after:w-6 after:shrink-0 after:bg-accent md:mt-6">
          Manufacturer &amp; supplier · {site.address.locality}
        </p>
        <p className="mx-auto mt-4 max-w-[38rem] text-base leading-relaxed text-slate md:mt-5 md:text-on-dark md:text-lg">
          Precision aftermarket <strong className="font-semibold text-navy md:text-white">hydraulic spools, seal kits &amp; wiper seals</strong>{" "}
          for backhoe loaders &amp; excavators. Built to high quality standards.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-9">
          <ButtonLink href="/products?category=spool-valves" variant="light" className="max-md:!border-control">
            Find your spool
          </ButtonLink>
          <ButtonLink href="/quote" variant="ghost" className="max-md:!border-control max-md:!text-navy">
            Get a quote
          </ButtonLink>
        </div>
        <a
          href="#products"
          className="group mt-6 inline-flex max-w-[32ch] flex-col items-center gap-3 rounded-md text-center text-base font-bold leading-relaxed text-navy md:text-white"
        >
          <span>Explore our catalogue</span>
          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-md bg-accent text-navy shadow-lg transition-colors duration-200 group-hover:bg-[#de6b0d] group-focus-visible:bg-[#de6b0d] motion-reduce:transition-none">
            <ChevronDownIcon
              size={30}
              strokeWidth={4}
              className="motion-safe:animate-[scroll-down_1.6s_ease-in-out_infinite]"
            />
          </span>
        </a>
      </HeroStage>
    </>
  );
}
