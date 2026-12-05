import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { telHrefFor, whatsappHref } from "@/lib/links";
import { site } from "@/lib/site";

/** Shared contact details for the home and About support sections. */
export function SupportPanel() {
  const whatsappDisplay = `+${site.whatsappNumber.slice(0, 2)} ${site.whatsappNumber.slice(2, 7)} ${site.whatsappNumber.slice(7)}`;

  return (
    <aside aria-label="24/7 support" className="on-dark mt-12 rounded-panel bg-navy p-6 text-white md:p-9">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
          <span className="display shrink-0 text-5xl font-extrabold leading-none text-accent md:text-6xl">24/7</span>
          <div className="sm:border-l sm:border-white/20 sm:pl-5">
            <h2 className="text-lg font-bold">Support, whenever you need it.</h2>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-on-dark">
              Need the right part? Call us or send your machine details on WhatsApp.
            </p>
          </div>
        </div>
        <div className="grid shrink-0 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-white/20 px-4 py-4 transition-colors hover:bg-white/10">
            <PhoneIcon size={22} className="shrink-0 text-accent" />
            <span>
              <span className="block text-xs text-on-dark">Call our team</span>
              <span className="mt-1 flex flex-col">
                {site.phoneNumbers.map((phone) => (
                  <a key={phone} href={telHrefFor(phone)} className="whitespace-nowrap text-base font-semibold hover:underline">
                    {phone}
                  </a>
                ))}
              </span>
            </span>
          </div>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/20 px-4 py-4 transition-colors hover:bg-white/10 active:bg-white/15 motion-reduce:transition-none">
            <WhatsAppIcon size={22} className="shrink-0 text-accent" />
            <span>
              <span className="block text-xs text-on-dark">WhatsApp us</span>
              <span className="mt-1 block whitespace-nowrap text-base font-semibold">{whatsappDisplay}</span>
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}
