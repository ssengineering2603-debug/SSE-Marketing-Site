const productionUrl = "https://www.sseearthmovingspareparts.com";
const url = process.env.NODE_ENV === "development"
  ? process.env.NEXT_PUBLIC_SITE_URL?.trim() || productionUrl
  : productionUrl;

/** Set NEXT_PUBLIC_CONTACT_PHONE in Vercel and .env.local when changing the primary call number. */
const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "+91 78349 20393";
const contactDigits = contactPhone.replace(/\D/g, "");
const phoneNumbers = [contactPhone, "+91 98918 83446"] as const;
const address = {
  streetAddress: "FCA-125, East Chawla Colony",
  locality: "Ballabgarh",
  region: "Haryana",
  postalCode: "121004",
  country: "IN",
  full: "FCA-125, East Chawla Colony, Ballabgarh, Faridabad, Haryana 121004, India",
};

export const site = {
  name: "S S Engineering",
  shortName: "SSE",
  websiteName: "SSE Earthmoving Spare Parts",
  tagline: "Precision Engineering. Reliable Performance.",
  description:
    "Manufacturer and supplier of high-precision hydraulic spools, seal kits and aftermarket spares for backhoe loaders and excavators — JCB, L&T, Escorts, Terex, Bull, Caterpillar, Case and Mahindra. 7+ years of experience, based in Faridabad.",
  url: url.replace(/\/$/, ""),
  locale: "en_IN",
  emails: ["ssengineering2603@gmail.com", "mavi_65@yahoo.in"],
  gstin: "06ALCPM1417A1ZV",
  phone: contactPhone,
  phoneNumbers,
  phoneHref: `+${contactDigits}`,
  whatsappNumber: "916360310110",
  address,
  hours: "Mon–Sat · 9:30–18:30 IST",
  mapsUrl: "https://maps.apple/p/L-AhtmVcMXE-uw",
  directionsUrl: "https://maps.apple.com/directions?destination=28.346136,77.322861",
  machines: ["JCB", "L&T", "Escorts", "Terex", "Bull", "Caterpillar", "Case", "Mahindra"],
  stats: [
    { value: 7, suffix: "+", label: "Years of industry experience" },
    { value: 15, suffix: "+", label: "States supplied across India" },
    { value: 70, suffix: "+", label: "Product variants" },
    { value: 8, suffix: "", label: "Equipment brands served" },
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
