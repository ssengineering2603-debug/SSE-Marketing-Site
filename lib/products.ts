import productsData from "@/data/products.json";
import { categories, getCategoryName } from "@/data/categories";
import { site } from "@/lib/site";

export type Product = {
  id: number;
  slug: string;
  name: string;
  other_kit_slug?: string;
  category: string;
  part_number: string;
  machine: string;
  model: string;
  year_from: number | null;
  year_to: number | null;
  valve_block: string;
  spool_position: string;
  pack_size?: string;
  material: string;
  images: string[];
  image_background?: "white";
  image_labels?: string[];
  image_note?: string;
  description: string;
  price: string;
  in_stock: string;
};

export const products = productsData as Product[];

export const valveBlocks = ["Husco", "Hydra Control", "Walvoil"] as const;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.slug !== product.slug,
  );
  const sameMachine = products.filter(
    (item) =>
      item.slug !== product.slug &&
      !sameCategory.includes(item) &&
      machineMatches(item, product.machine.split(" / ")[0]),
  );
  return [...sameCategory, ...sameMachine].slice(0, limit);
}

export function getCategoryCounts() {
  return categories.map((category) => ({
    ...category,
    count: products.filter((product) => product.category === category.slug)
      .length,
  }));
}

export function getCategoryImage(slug: string): string | undefined {
  return products.find(
    (product) => product.category === slug && product.images.length > 0,
  )?.images[0];
}

export function machineMatches(product: Product, brand: string): boolean {
  const query = brand.trim().toLowerCase();
  return product.machine
    .split("/")
    .map((value) => value.trim().toLowerCase())
    .some((value) => value === query || (query === "caterpillar" && value === "cat"));
}

export function getMachineCounts() {
  return site.machines.map((brand) => ({
    brand,
    count: products.filter((product) => machineMatches(product, brand)).length,
  }));
}

