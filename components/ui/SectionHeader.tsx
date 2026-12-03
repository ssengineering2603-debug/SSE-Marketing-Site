import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

/**
 * Eyebrow + condensed display heading on the left, intro/action on the right.
 * `index` is accepted for older call sites but no longer shown.
 */
export function SectionHeader({
  label,
  title,
  intro,
  action,
  tone = "light",
  className,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  intro?: string;
  action?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "reveal flex flex-wrap items-end justify-between gap-8",
        className,
      )}
    >
      <div className="min-w-0 w-full md:w-auto">
        <Eyebrow tone={tone}>{label}</Eyebrow>
        <h2 className="display heading-section mt-4 max-w-full [overflow-wrap:anywhere]">
          {title}
        </h2>
      </div>
      {intro || action ? (
        <div className="flex max-w-[420px] flex-col items-start gap-5">
          {intro ? (
            <p
              className={cn(
                "text-base leading-relaxed",
                tone === "dark" ? "text-on-dark" : "text-slate",
              )}
            >
              {intro}
            </p>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}
