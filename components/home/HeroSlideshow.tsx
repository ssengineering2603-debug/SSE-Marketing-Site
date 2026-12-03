"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Source = { src: string; srcSet?: string; width: number; height: number };

export type HeroSlide = {
  desktop: Source;
  alt: string;
  caption: string;
};

const INTERVAL_MS = 6000;

/** Crossfading photos, with desktop-only zoom and parallax. */
export function HeroSlides({ slides, active }: { slides: HeroSlide[]; active: number }) {
  return (
    <div className="absolute inset-0 md:hero-parallax md:-top-[2%] motion-reduce:animate-none">
      {slides.map((slide, index) => {
        const on = index === active;
        return (
          <div
            key={slide.desktop.src}
            aria-hidden={on ? undefined : "true"}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none",
              on ? "opacity-100" : "opacity-0",
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Optimized src and srcSet come from getImageProps in Hero.tsx. */}
            <img
              src={slide.desktop.src}
              srcSet={slide.desktop.srcSet}
              sizes="100vw"
              alt={on ? slide.alt : ""}
              width={slide.desktop.width}
              height={slide.desktop.height}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              decoding="async"
              className={cn(
                "h-full w-full object-contain object-bottom transition-transform duration-[7000ms] ease-out md:object-cover md:object-center motion-reduce:transition-none",
                on ? "md:scale-[1.08]" : "scale-100",
              )}
            />
          </div>
        );
      })}
    </div>
  );
}

/** Advances the background photos every few seconds. */
export function useSlideshow(count: number) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActive((value) => (value + 1) % count);
      }
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count]);

  return active;
}

/**
 * Full-width photos below the copy on mobile; a photo backdrop on desktop.
 */
export function HeroStage({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: ReactNode;
}) {
  const active = useSlideshow(slides.length);

  return (
    <div className="hero-frame">
      <section
        aria-label="Featured"
        className="hero-stage on-dark relative flex flex-col overflow-hidden bg-ink text-white md:block"
      >
        <div className="relative order-2 aspect-[3/2] w-full overflow-hidden md:absolute md:inset-0 md:aspect-auto">
          <HeroSlides slides={slides} active={active} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink to-transparent md:hidden" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-[radial-gradient(ellipse_46%_40%_at_50%_50%,rgba(8,17,40,0.62)_0%,rgba(8,17,40,0.3)_60%,rgba(8,17,40,0.18)_100%),linear-gradient(0deg,rgba(8,17,40,0.9)_0%,rgba(8,17,40,0)_34%),linear-gradient(180deg,rgba(8,17,40,0.6)_0%,rgba(8,17,40,0)_24%)] md:block"
        />
        <div className="relative order-1 mx-auto flex w-full max-w-site flex-1 flex-col px-gutter pb-8 pt-28 md:h-full md:pb-[clamp(24px,4vh,40px)]">
          <div className="flex flex-1 flex-col items-center justify-center text-center">{children}</div>
        </div>
      </section>
    </div>
  );
}
