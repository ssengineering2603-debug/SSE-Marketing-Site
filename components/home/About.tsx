import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SupportPanel } from "@/components/ui/SupportPanel";
import { site } from "@/lib/site";

/** Orange panel that opens like a curtain as it scrolls in, with headline numbers. */
export function About() {
  return (
    <section id="about" className="curtain-sec relative scroll-mt-24 bg-ink">
      <div className="curtain bg-accent pb-[clamp(64px,8vw,112px)] pt-[clamp(80px,11vw,160px)] text-navy">
        <Container className="curtain-in">
          <Eyebrow tone="accent">About SSE</Eyebrow>
          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(220px,280px)]">
            <p className="fill-wrap display max-w-[22ch] text-[clamp(26px,3.4vw,52px)] font-bold leading-[0.98]">
              <span className="fill-text">
                For over 7 years we have manufactured precision hydraulic
                components for backhoe loaders — delivering consistent quality,
                precision and dependable service across India.
              </span>
            </p>
            <figure className="mx-auto w-full max-w-[280px] lg:mx-0 lg:justify-self-end">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/videos/sse-workshop-poster.png"
                aria-label="A look inside the SSE workshop"
                className="aspect-[9/16] w-full rounded-panel bg-ink object-cover shadow-xl"
              >
                <source src="/videos/sse-workshop.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
              <figcaption className="mt-4">
                <h2 className="text-lg font-bold">Inside the SSE workshop</h2>
                <p className="mt-1 text-sm leading-relaxed text-navy/80">
                  A short look at the machinery behind the hydraulic components
                  and aftermarket parts we make in Faridabad.
                </p>
              </figcaption>
            </figure>
          </div>

          <dl className="mt-[clamp(56px,7vw,96px)] grid grid-cols-2 border-t-2 border-navy min-[761px]:grid-cols-4">
            {site.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse pr-6 pt-7">
                <dt className="mt-2.5 text-[15px] font-semibold">{stat.label}</dt>
                <dd className="display text-[clamp(40px,4.2vw,68px)] font-extrabold leading-[0.9]">
                  {stat.suffix ? (
                    <>
                      {stat.value}
                      <span className="text-[0.6em]">{stat.suffix}</span>
                    </>
                  ) : (
                    String(stat.value).padStart(2, "0")
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 flex flex-wrap items-center gap-6">
            <ButtonLink href="/about" variant="on-accent">
              How we work
            </ButtonLink>
            <p className="max-w-[40ch] text-[15px] font-semibold">
              Precision in every component. Reliability in every
              partnership.
            </p>
          </div>
          <SupportPanel />
        </Container>
      </div>
    </section>
  );
}
