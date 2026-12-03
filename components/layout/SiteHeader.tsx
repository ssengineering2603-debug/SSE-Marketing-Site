import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLinks } from "@/components/layout/NavLinks";
import { QuickSearch } from "@/components/layout/QuickSearch";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { telHref } from "@/lib/links";
import { site } from "@/lib/site";

/** Sticky navigation with consistent contrast. */
export function SiteHeader() {
  return (
    <header className="on-dark sticky top-0 z-50 -mb-[82px] bg-ink px-[clamp(10px,2vw,24px)] pt-3.5 shadow-sm">
      <div className="pointer-events-auto mx-auto flex h-[68px] max-w-site items-center justify-between gap-3 px-1 sm:px-3.5">
        <Logo priority className="h-10 sm:h-14" />
        <NavLinks />
        <div className="flex items-center gap-2.5">
          <QuickSearch />
          <a
            href={telHref}
            aria-label={`Call ${site.phone}`}
            className="icbtn icbtn-light hidden h-[46px] w-[46px] !border-on-dark min-[1240px]:grid"
          >
            <PhoneIcon size={18} />
          </a>
          <ButtonLink href="/quote" variant="light" size="sm" className="hidden sm:inline-flex">
            Get a quote
          </ButtonLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
