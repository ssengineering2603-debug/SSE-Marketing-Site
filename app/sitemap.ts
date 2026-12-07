import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { buildProductsHref, PAGE_SIZE } from "@/lib/filters";
import { getCategoryCounts, products } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set(["/", "/about", "/gallery", "/blog", "/quote", "/contact"]);
  const catalogues = [{ slug: undefined, count: products.length }, ...getCategoryCounts()];

  for (const { slug, count } of catalogues) {
    for (let page = 1; page <= Math.max(1, Math.ceil(count / PAGE_SIZE)); page++) {
      paths.add(buildProductsHref({ category: slug }, {}, page));
    }
  }
  for (const product of products) paths.add(`/products/${product.slug}`);

  return [
    // Next 15 writes <loc> verbatim. Escape the separator in paginated category URLs.
    ...Array.from(paths, path => ({ url: absoluteUrl(path).replaceAll("&", "&amp;") })),
    ...posts.map(post => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updated ?? post.date,
    })),
  ];
}
