"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Source = { src: string; srcSet?: string; width: number; height: number };

export type HeroSlide = {
  desktop: Source;
  alt: string;
  caption: string;
};

export function HeroStage({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-label="Featured"
      className="grid bg-cream pt-[82px] text-navy lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <div className="relative flex flex-col">
        <div className="relative aspect-[3/2] lg:aspect-auto lg:flex-1">
          {slides.map((slide, index) => (
            // Optimized src and srcSet come from getImageProps in Hero.tsx.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={slide.desktop.src}
              src={slide.desktop.src}
              srcSet={slide.desktop.srcSet}
              sizes="(min-width: 1024px) 54vw, 100vw"
              alt={index === active ? slide.alt : ""}
              aria-hidden={index !== active}
              width={slide.desktop.width}
              height={slide.desktop.height}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              className={cn(
                "absolute inset-0 h-full w-full object-contain transition-opacity duration-500 motion-reduce:transition-none lg:object-cover",
                index === active ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
        <div role="group" aria-label="Select hero photo" className="flex justify-center lg:absolute lg:inset-x-0 lg:bottom-3">
          <div className="flex rounded-full bg-cream px-2">
            {slides.map((slide, index) => (
              <button
                key={slide.desktop.src}
                type="button"
                aria-label={`Show photo ${index + 1}: ${slide.caption}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className="grid h-11 w-11 place-items-center rounded-full"
              >
                <span className={cn("h-2.5 rounded-full border border-navy", index === active ? "w-5 bg-navy" : "w-2.5")} />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex min-w-0 flex-col items-center justify-center px-gutter pb-8 pt-3 text-center lg:py-14">
        {children}
      </div>
    </section>
  );
}
