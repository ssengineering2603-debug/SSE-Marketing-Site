import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { mailHref, telHrefFor, whatsappHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Our Faridabad Parts Team",
  description:
    "Contact S S Engineering (SSE) in Faridabad, Haryana for spool valves, seal kits and hydraulic spares. Call, WhatsApp or request a quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Faridabad, Haryana."
        intro="Call, WhatsApp or send a quote request. We reply during business hours."
      />

      <Container className="py-10 md:py-14">
        <div className="grid grid-cols-4 gap-x-4 gap-y-12 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8">
          <div className="col-span-4 lg:col-span-6">
            <dl>
              <div className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 border-t border-navy/20 py-5">
                <dt className="text-sm font-semibold text-muted">
                  Phone
                </dt>
                <dd className="flex flex-col gap-2 text-base">
                  {site.phoneNumbers.map((phone) => (
                    <a
                      key={phone}
                      href={telHrefFor(phone)}
                      className="font-bold underline underline-offset-4"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>

              <div className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 border-t border-navy/20 py-5">
                <dt className="text-sm font-semibold text-muted">
                  WhatsApp
                </dt>
                <dd className="text-base">
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="underline-offset-4 hover:underline"
                  >
                    Message on WhatsApp
                  </a>
                </dd>
              </div>

              <div className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 border-t border-navy/20 py-5">
                <dt className="text-sm font-semibold text-muted">
                  Email
                </dt>
                <dd className="flex flex-col gap-2 break-all text-base">
                  {site.emails.map((email) => (
                    <a
                      key={email}
                      href={mailHref(undefined, email)}
                      className="font-semibold underline underline-offset-4"
                    >
                      {email}
                    </a>
                  ))}
                </dd>
              </div>

              <div className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 border-t border-navy/20 py-5">
                <dt className="text-sm font-semibold text-muted">
                  Address
                </dt>
                <dd className="text-base leading-relaxed text-slate">
                  <address className="not-italic">
                    {site.name}
                    <br />
                    {site.address.full}
                  </address>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
                  >
                    Open in maps
                  </a>
                </dd>
              </div>

              <div className="grid gap-2 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 border-y border-navy/20 py-5">
                <dt className="text-sm font-semibold text-muted">
                  Hours
                </dt>
                <dd className="text-base font-medium text-slate">{site.hours}</dd>
              </div>
            </dl>
          </div>

          <div className="col-span-4 lg:col-span-5 lg:col-start-8">
            <div className="border border-line bg-paper p-6 md:p-8">
              <p className="text-sm font-semibold text-muted">
                Quote requests
              </p>
              <h2 className="heading-subsection mt-3">
                Send the machine details.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate">
                Include the machine model, year, valve block and the quantity you
                need. A photo of the old part helps us confirm the fitment.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href="/quote">Request a quote</ButtonLink>
                <ButtonLink
                  href={whatsappHref(
                    "Hello SSE, I would like to enquire about a part.",
                  )}
                  variant="whatsapp"
                >
                  WhatsApp us
                </ButtonLink>
              </div>
              <p className="mt-6 border-t border-line pt-4 text-xs font-bold uppercase leading-relaxed tracking-[0.14em] text-muted">
                Dealer and bulk enquiries welcome
                <br />
                Dispatch across India
              </p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
