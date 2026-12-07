const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

// Load the existing TypeScript helpers without adding a test dependency.
const root = path.resolve(__dirname, "..");
const cache = new Map();
function load(relative) {
  if (relative.endsWith(".json")) return require(path.join(root, relative));
  const filename = path.join(root, `${relative}.ts`);
  if (cache.has(filename)) return cache.get(filename).exports;
  const module = { exports: {} };
  cache.set(filename, module);
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  });
  vm.runInNewContext(outputText, {
    module, exports: module.exports, process, URL, URLSearchParams,
    require: (id) => id.startsWith("@/") ? load(id.slice(2)) : require(id),
  }, { filename });
  return module.exports;
}

process.env.NODE_ENV = "production";
process.env.NEXT_PUBLIC_SITE_URL = "https://stale-deployment.example";
const { products, getProductBySlug } = load("lib/products");
const { categories } = load("data/categories");
const { filterProducts, parseProductFilters } = load("lib/filters");
const { getPartType, getSpecRows, getDescriptionSections } = load("lib/product-content");
const { productWhatsappHref } = load("lib/links");
const { productSchema } = load("lib/schema");

const production = "https://www.sseearthmovingspareparts.com";
const sitemap = load("app/sitemap").default().map(entry => new URL(entry.url.replaceAll("&amp;", "&")));
assert.ok(sitemap.every(url => url.origin === production));
assert.equal(new Set(sitemap.map(url => url.href)).size, sitemap.length);
assert.equal(load("app/robots").default().sitemap, production + "/sitemap.xml");
for (const category of categories) {
  assert.ok(sitemap.some(url => url.searchParams.get("category") === category.slug));
}
for (const product of products) {
  assert.ok(sitemap.some(url => url.pathname === "/products/" + product.slug));
}

const { validateQuote } = load("lib/validation");
const contact = { name: "Test Buyer", phone: "1234567890" };
const quote = validateQuote({
  ...contact,
  items: [
    { slug: products[0].slug, quantity: "2 sets" },
    { description: "Custom 42 mm seal", quantity: "3" },
  ],
});
assert.equal(quote.ok, true);
assert.equal(quote.data.items[0].name, products[0].name);
assert.ok(quote.data.items[0].details.includes(products[0].part_number));
assert.equal(quote.data.items[1].details, "Custom 42 mm seal");
assert.equal(quote.data.items[1].quantity, "3");
assert.equal(validateQuote({ ...contact, items: [{ slug: "unknown", quantity: "1" }] }).ok, false);
assert.equal(validateQuote({ ...contact, items: [{ description: " ", quantity: "1" }] }).ok, false);
assert.equal(validateQuote({ ...contact, product: "Legacy enquiry" }).ok, true);

assert.equal(new Set(products.map(p => p.id)).size, products.length);
assert.equal(new Set(products.map(p => p.slug)).size, products.length);
for (const product of products) {
  assert.ok(categories.some(c => c.slug === product.category), product.slug);
  for (const image of product.images) assert.ok(fs.existsSync(path.join(root, "public", image)), image);
  const isPhoto = image => /\/(?:original-|catalog-photo\.|supplied-packet\.)/.test(image);
  const firstPhoto = product.images.findIndex(isPhoto);
  if (firstPhoto >= 0) assert.ok(product.images.slice(firstPhoto).every(isPhoto), product.slug);
  if (product.image_labels) {
    assert.equal(product.image_labels.length, product.images.length, product.slug);
    assert.ok(product.image_labels.every(label => label.trim() && !label.includes("AI-generated")), product.slug);
  }
}
for (const category of categories) assert.ok(fs.existsSync(path.join(root, "public", category.image)), category.slug);

for (const [slug, query, type] of [
  ["slew-and-hydraulic-cylinders", "slew cylinder", "Slew and hydraulic cylinders"],
  ["ram-cylinder-seals", "ram seals", "Ram cylinder seals"],
]) {
  const product = getProductBySlug(slug);
  assert.ok(product);
  assert.ok(filterProducts({ q: query }).some(p => p.slug === slug));
  assert.ok(filterProducts({ category: product.category }).some(p => p.slug === slug));
  assert.equal(getPartType(product), type);
  assert.equal(product.part_number, "");
  assert.equal(product.images.length, 4);
  assert.equal(product.image_labels.at(-1), "Original supplied photo");
  assert.ok(!("sku" in productSchema(product)));
  assert.equal(getSpecRows(product).find(row => row.label === "Part no.").value, "Confirmed on enquiry");
  const description = JSON.stringify(getDescriptionSections(product));
  assert.ok(!description.includes("valve block"), "Cylinder listings must not inherit valve-block instructions");
  assert.ok(!description.includes("Spools are sleeved"));
  const message = new URL(productWhatsappHref(product.part_number, product.name)).searchParams.get("text");
  assert.ok(message.includes(product.name));
  assert.ok(!message.includes("()"));
}
const existing = products.find(p => p.part_number);
const walvoilFilters = parseProductFilters({ machine: "Case", valve: "Walvoil", q: "excavator" });
assert.equal(walvoilFilters.machine, "Case");
assert.ok(filterProducts(walvoilFilters).some(p => p.slug === "lnt-terex-escorts-case-excavator-spool-walvoil"));
assert.ok(filterProducts({ machine: "Caterpillar" }).some(p => p.slug === "cat-424b-excavator-spool"));
assert.equal(productSchema(existing).sku, existing.part_number);
assert.ok(new URL(productWhatsappHref(existing.part_number, existing.name)).searchParams.get("text").includes(existing.part_number));

for (const product of products) {
  if (product.category === "spool-valves") assert.ok(product.pack_size);
  assert.equal(getSpecRows(product).find(row => row.label === "Supplied as")?.value, product.pack_size);
  assert.equal(productSchema(product).additionalProperty.find(row => row.name === "Pack size")?.value, product.pack_size);
}

const loaderKit = getProductBySlug("lnt-escorts-terex-wiper-seal-kit");
const excavatorKit = getProductBySlug("lnt-escorts-terex-excavator-valve-block-wiper-seal-kit");
for (const [kit, otherKit, pack] of [[loaderKit, excavatorKit, "1 kit (2 sets)"], [excavatorKit, loaderKit, "1 kit (6 sets)"]]) {
  assert.equal(kit.other_kit_slug, otherKit.slug);
  assert.equal(kit.pack_size, pack);
  assert.equal(kit.images.length, 5);
  assert.ok(!kit.images.some(src => otherKit.images.includes(src)));
  const supplied = getDescriptionSections(kit).find(section => section.heading === "What you get").paragraphs.join(" ");
  assert.ok(supplied.includes(pack) && !supplied.includes("protective tubes"));
  for (const machine of ["L&T", "Escorts", "Terex"]) {
    assert.ok(filterProducts({ category: "seal-kits", machine, q: kit.spool_position }).includes(kit));
  }
}

for (const slug of [
  "cat-424-excavator-seal-kit", "excavator-valve-block-wiper-seal-kit",
  "jcb-2d-excavator-wiper-seal-kit-12-sets", "lnt-seal-kit",
]) {
  const kit = getProductBySlug(slug);
  assert.equal(kit.category, "seal-kits");
  assert.equal(kit.image_background, "white");
  assert.deepEqual(Array.from(kit.images), ["overhead", "front", "left", "rear"].map(view =>
    `/images/products/${slug}/studio-${view}.webp`
  ));
}
const lntPacket = getProductBySlug("lnt-seal-kit");
assert.equal(getPartType(lntPacket), "Seal kit");
assert.ok(!JSON.stringify(getDescriptionSections(lntPacket)).includes("valve block"));
console.log(`Catalogue checks passed for ${products.length} products and ${categories.length} categories.`);
