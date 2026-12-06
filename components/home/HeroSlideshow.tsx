"use client";

import { useEffect, useState, type ReactNode } from "react";
import { BurstIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

type Source = { src: string; srcSet?: string; width: number; height: number };

export type HeroSlide = {
  desktop: Source;
  mobile?: Source;
  alt: string;
  caption: string;
};

const INTERVAL_MS = 6000;
const spoolMessage = "We make custom precision spools and other parts for excavator cranes and backhoe loader cranes.";

/** Background photo layers for the hero. Rendered behind the hero copy. */
export function HeroSlides({ slides, active }: { slides: HeroSlide[]; active: number }) {
  return (
    <div className="hero-parallax absolute inset-x-0 -top-[2%] bottom-0">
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
            <picture className="block h-full w-full">
              {slide.mobile ? (
                <source
                  media="(max-width: 767px)"
                  srcSet={slide.mobile.srcSet ?? slide.mobile.src}
                  sizes="100vw"
                />
              ) : null}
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
                  "h-full w-full object-cover transition-transform duration-[7000ms] ease-out motion-reduce:transition-none",
                  on ? "scale-[1.08]" : "scale-100",
                )}
              />
            </picture>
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
 * Full-height hero shell: crossfading photos, scrims and the server-rendered
 * copy as children.
 */
export function HeroStage({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: ReactNode;
}) {
  const active = useSlideshow(slides.length);
  const [paused, setPaused] = useState(false);

  return (
    <div className="hero-frame">
      <section
        aria-label="Featured"
        className="hero-stage on-dark relative flex flex-col overflow-hidden bg-ink text-white"
      >
        <HeroSlides slides={slides} active={active} />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_46%_40%_at_50%_50%,rgba(8,17,40,0.62)_0%,rgba(8,17,40,0.3)_60%,rgba(8,17,40,0.18)_100%),linear-gradient(0deg,rgba(8,17,40,0.9)_0%,rgba(8,17,40,0)_34%),linear-gradient(180deg,rgba(8,17,40,0.6)_0%,rgba(8,17,40,0)_24%)]"
        />
        <div className="relative mx-auto flex w-full max-w-site flex-1 flex-col px-gutter pb-[clamp(24px,4vh,40px)] pt-28">
          <div className="flex flex-1 flex-col items-center justify-center text-center">{children}</div>
        </div>
        <div id="custom-spools" className="relative flex items-center border-t-2 border-navy bg-accent text-navy">
          <p className="sr-only motion-reduce:not-sr-only motion-reduce:w-full motion-reduce:px-5 motion-reduce:py-4 motion-reduce:text-center motion-reduce:font-bold">{spoolMessage}</p>
          <div className="mq min-w-0 flex-1 overflow-hidden py-4 motion-reduce:hidden">
            <div className="mq-track" aria-hidden="true" style={paused ? { animationPlayState: "paused" } : undefined}>
              {Array.from({ length: 6 }, (_, index) => (
                <span key={index} className="display inline-flex items-center gap-7 whitespace-nowrap pl-7 text-[clamp(20px,2.4vw,36px)] font-black uppercase leading-none">
                  {spoolMessage}
                  <BurstIcon size={22} />
                </span>
              ))}
            </div>
          </div>
          <button type="button" aria-label={paused ? "Resume scrolling message" : "Pause scrolling message"}
            onClick={() => setPaused(!paused)}
            className="mr-4 grid h-11 w-11 shrink-0 place-items-center rounded-full text-xl font-bold hover:bg-navy/10 focus-visible:outline-navy motion-reduce:hidden">
            <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
