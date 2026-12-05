import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { mailHref, telHrefFor, whatsappHref } from "@/lib/links";
import { site } from "@/lib/site";

/** Shared contact details for the home and About support sections. */
export function SupportPanel() {
  const whatsappDisplay = `+${site.whatsappNumber.slice(0, 2)} ${site.whatsappNumber.slice(2, 7)} ${site.whatsappNumber.slice(7)}`;
  const cardClassName = "flex min-h-32 flex-col rounded-2xl border border-white/20 bg-white/5 p-4";

  return (
    <aside aria-label="24/7 support" className="on-dark mt-12 rounded-panel bg-navy p-6 text-white md:p-9">
      <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 xl:shrink-0">
          <span className="display shrink-0 text-5xl font-extrabold leading-none text-accent md:text-6xl">24/7</span>
          <div className="sm:border-l sm:border-white/20 sm:pl-5">
            <h2 className="text-lg font-bold">Support, whenever you need it.</h2>
            <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-on-dark">
              Need the right part? Call, WhatsApp, or email our team.
            </p>
          </div>
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-2 xl:max-w-[760px] xl:grid-cols-3">
          <div className={cardClassName}>
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                <PhoneIcon size={20} />
              </span>
              <span className="text-sm font-semibold text-white">Call our team</span>
            </div>
            <div className="mt-4 space-y-2">
              {site.phoneNumbers.map((phone) => (
                <a
                  key={phone}
                  href={telHrefFor(phone)}
                  aria-label={`Call ${phone}`}
                  className="block text-sm font-semibold leading-tight text-white transition-colors hover:text-accent focus-visible:underline"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp us at ${whatsappDisplay}`}
            className={`${cardClassName} group transition-colors hover:bg-white/10 active:bg-white/15 motion-reduce:transition-none`}
          >
            <span className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                <WhatsAppIcon size={20} />
              </span>
              <span className="text-sm font-semibold text-white">WhatsApp us</span>
            </span>
            <span className="mt-4 text-sm font-semibold leading-snug text-white group-hover:text-accent">
              {whatsappDisplay}
            </span>
          </a>
          <a
            href={mailHref()}
            aria-label={`Email ${site.emails[0]}`}
            className={`${cardClassName} group transition-colors hover:bg-white/10 active:bg-white/15 motion-reduce:transition-none`}
          >
            <span className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-accent">
                <MailIcon size={20} />
              </span>
              <span className="text-sm font-semibold text-white">Email our team</span>
            </span>
            <span className="mt-4 break-all text-sm font-semibold leading-snug text-white group-hover:text-accent">
              {site.emails[0]}
            </span>
          </a>
        </div>
      </div>
    </aside>
  );
}
