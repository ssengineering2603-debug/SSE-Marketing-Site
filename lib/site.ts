const url = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sse-rosy.vercel.app";

/**
 * Contact number for calls, kept out of the repository. Set
 * NEXT_PUBLIC_CONTACT_PHONE (e.g. "+91 98765 43210") in Vercel and .env.local.
 */
const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+91 00000 00000";
const contactDigits = contactPhone.replace(/\D/g, "");
const address = {
  streetAddress: "FCA-125, East Chawla Colony",
  locality: "Ballabgarh",
  region: "Haryana",
  postalCode: "121004",
  country: "IN",
  full: "FCA-125, East Chawla Colony, Ballabgarh, Faridabad, Haryana 121004, India",
};
const addressQuery = encodeURIComponent(address.full);

export const site = {
  name: "S S Engineering",
  shortName: "SSE",
  tagline: "Precision Engineering. Reliable Performance.",
  description:
    "Manufacturer and supplier of high-precision hydraulic spools, seal kits and aftermarket spares for backhoe loaders and excavators — JCB, L&T, Escorts, Terex, Bull, Caterpillar and Mahindra. 7+ years of experience, based in Faridabad.",
  url: url.replace(/\/$/, ""),
  locale: "en_IN",
  email: "mavi_65@yahoo.in",
  gstin: "06ALCPM1417A1ZV",
  phone: contactPhone,
  phoneHref: `+${contactDigits}`,
  whatsappNumber: "917834920393",
  address,
  hours: "Mon–Sat · 9:30–18:30 IST",
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${addressQuery}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${addressQuery}`,
  machines: ["JCB", "L&T", "Escorts", "Terex", "Bull", "Caterpillar", "Mahindra"],
  stats: [
    { value: 7, suffix: "+", label: "Years of industry experience" },
    { value: 15, suffix: "+", label: "States supplied across India" },
    { value: 70, suffix: "+", label: "Product variants" },
    { value: 7, suffix: "", label: "Equipment brands served" },
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Catalogue", href: "/products" },
    { label: "Quality", href: "/#quality" },
    { label: "Contact", href: "/contact" },
  ],
  footerNav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Catalogue", href: "/products" },
    { label: "Gallery", href: "/gallery" },
    { label: "Journal", href: "/blog" },
    { label: "Get a quote", href: "/quote" },
  ],
} as const;

export type Site = typeof site;
