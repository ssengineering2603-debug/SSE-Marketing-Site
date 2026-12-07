import { BurstIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

/** Orange band of machine brand names scrolling endlessly; pauses on hover. */
export function BrandMarquee() {
  const loop = [...site.machines, ...site.machines];

  return (
    <section
      aria-label="Compatible machine brands"
      className="mq mq-band overflow-hidden"
    >
      <p className="sr-only">{site.machines.join(", ")}</p>
      <div className="mq-track" aria-hidden="true">
        {loop.map((brand, index) => (
          <span key={`${brand}-${index}`} className="inline-flex items-center gap-10 pr-10">
            <span className="display mq-label">
              {brand}
            </span>
            <BurstIcon size={28} />
          </span>
        ))}
      </div>
    </section>
  );
}
