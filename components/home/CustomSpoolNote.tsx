import { ButtonLink } from "@/components/ui/Button";
import { ChevronDownIcon } from "@/components/ui/Icons";
import styles from "./CustomSpoolNote.module.css";

export function CustomSpoolNote() {
  return (
    <details id="custom-spools" className={`group mt-12 scroll-mt-28 rounded-card border border-line bg-white text-navy ${styles.card}`}>
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-card p-5 sm:gap-7 sm:px-8 sm:py-6">
        <span aria-hidden="true" className={styles.envelope}>
          <span className={styles.letter} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="display block text-2xl font-bold leading-tight sm:text-3xl">
            Made-to-order precision spools
          </span>
          <span className="mt-1 block text-sm font-semibold text-accent-dark">
            <span className="group-open:hidden">Open the workshop note</span>
            <span className="hidden group-open:inline">Close the workshop note</span>
          </span>
        </span>
        <ChevronDownIcon size={20} className="shrink-0 group-open:rotate-180" />
      </summary>
      <div className={`mx-5 mb-5 rounded-xl border-l-4 border-accent bg-cream p-5 sm:mx-8 sm:mb-7 sm:p-6 ${styles.message}`}>
        <p className="max-w-2xl text-base leading-relaxed sm:text-lg">
          We make precision hydraulic spools to order for excavator cranes and backhoe loader cranes.
          Send us your machine model, spool dimensions and the quantity you need for a custom quote.
        </p>
        <ButtonLink href="/quote#quote-items" size="sm" className="mt-4">Request a custom spool quote</ButtonLink>
      </div>
    </details>
  );
}
