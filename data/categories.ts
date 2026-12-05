export type Category = {
  slug: string;
  name: string;
  shortName: string;
  index: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "spool-valves",
    name: "Spool Valves",
    shortName: "Spools",
    index: "01",
    description:
      "Loader, excavator and unloader spools for Husco, Hydra Control and Walvoil valve blocks.",
    image: "/images/products/jcb-3dx-excavator-spool/ai-front-v1.webp",
  },
  {
    slug: "seal-kits",
    name: "Seal Kits",
    shortName: "Seals",
    index: "02",
    description:
      "Spool wiper kits, pump and transmission seals, O-rings and other sealing parts for earthmoving equipment.",
    image: "/images/products/jcb-hydraulic-pump-seal-kit-parker/packet/ai-front-v2.webp",
  },
  {
    slug: "gear-lever-sets",
    name: "Gear Lever Sets",
    shortName: "Gear levers",
    index: "03",
    description:
      "Machined gear lever sets for JCB 3DX and other earthmoving applications.",
    image: "/images/products/gear-lever-set-jcb-3dx/ai-front-v2.webp",
  },
  {
    slug: "hydro-clamp-seals",
    name: "Hydra Clamp Seals",
    shortName: "Clamp seals",
    index: "04",
    description:
      "Hydra clamp seal sets for hydraulic clamp circuits on loaders and excavators.",
    image: "/images/products/hydro-clamp-seal-kit/original-photo.jpg",
  },
  {
    slug: "slew-plunger-bolts",
    name: "Slew Plunger Bolts",
    shortName: "Plunger bolts",
    index: "05",
    description:
      "Replacement slew plunger bolts for excavator slew and brake assemblies.",
    image: "/images/products/slew-plunger-bolt/ai-front-v1.webp",
  },
  {
    slug: "stub-axles",
    name: "Stub Axles",
    shortName: "Stub axles",
    index: "06",
    description:
      "Machined stub axles for JCB 3DX and other loader front axle assemblies.",
    image: "/images/products/stub-axle-jcb-3dx/ai-front-v1.webp",
  },
  {
    slug: "hub-seals",
    name: "Stub Axle with Front Hub Seal",
    shortName: "Hub seals",
    index: "07",
    description:
      "Stub axle assemblies supplied with the matching front hub seal.",
    image: "/images/products/stub-axle-with-front-hub-seal/axle-seal-front.webp",
  },
  {
    slug: "hydraulic-cylinders",
    name: "Hydraulic Cylinders",
    shortName: "Cylinders",
    index: "08",
    description:
      "Slew and other hydraulic cylinders for backhoes and loaders. Confirm mounting and dimensions on enquiry.",
    image: "/images/products/slew-and-hydraulic-cylinders/original-photo.jpg",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getCategoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug;
}
