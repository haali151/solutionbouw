import catalogData from "../../data/haarden-import.json";

type ImportedHaard = (typeof catalogData.products)[number];

export type CatalogHaard = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  productType: string;
  price: number | null;
  oldPrice: number | null;
  currency: string;
  description: string;
  facts: string[];
  images: string[];
  available: boolean;
  variants: {
    id: string;
    title: string;
    sku: string;
    available: boolean;
    price: number | null;
    compareAtPrice: number | null;
  }[];
};

export type HaardenCard = Pick<CatalogHaard, "id" | "slug" | "name" | "brand" | "productType" | "price" | "oldPrice" | "available"> & {
  image: string | null;
};

function safeName(value = "") {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function imageExtension(imageUrl: string) {
  try {
    const extension = new URL(imageUrl).pathname.split(".").pop()?.toLowerCase();
    if (extension && ["jpg", "jpeg", "png", "webp", "avif"].includes(extension)) return extension;
  } catch {
    // Keep the import's existing JPEG fallback for invalid image URLs.
  }
  return "jpg";
}

const normalize = (value?: string | null) => (value ?? "").toLowerCase().replace(/[\s_-]+/g, "");
const nonElectricKeywords = ["gashaard", "gaskachel", "houtkachel", "houthaard", "pelletkachel", "pellethaard", "bioethanol"];
const blockedExactTags = new Set(["gas", "hout", "pellet", "pellets", "bioethanol"]);

function isElectricFireplace(product: ImportedHaard) {
  const fields = [product.title, product.slug, product.productType].map(normalize);
  const tags = new Set((product.tags ?? []).map(normalize));
  if (fields.some((field) => nonElectricKeywords.some((word) => field.includes(word)))) return false;
  if ([...tags].some((tag) => blockedExactTags.has(tag) || nonElectricKeywords.some((word) => tag.includes(word)))) return false;
  if (fields[0].includes("tvmeubel")) return false;

  if (tags.has("elektrisch") || fields.some((field) => field.includes("elektrischehaard"))) return true;

  // These existing electric product ranges lack an electric tag in the import.
  // Unknown future products are not treated as electric merely by exclusion.
  const vendor = (product.vendor ?? "").toLowerCase().trim();
  const name = product.title ?? "";
  return (
    (vendor === "dutch fires" && /\b(decori slimline|royal diamond|deep diamond|mazar 3d|modern steel|fortuna)\b/i.test(name)) ||
    (vendor === "british fires" && /\bnew\s*forest\b/i.test(name)) ||
    (vendor === "trimline fires" && /\b\d+e\s+solus\b/i.test(name)) ||
    (vendor === "diamondflame.nl" && /^kalfire\s+e[-\s]/i.test(name))
  );
}

function describeModel(product: ImportedHaard) {
  const tags = new Set((product.tags ?? []).map(normalize));
  const mount = tags.has("inbouw") ? "Inbouw" : tags.has("inzet") ? "Inzet" : tags.has("vrijstaand") ? "Vrijstaand" : "";
  const water = tags.has("waterdamphaarden") || normalize(product.productType).includes("waterdamp");
  const sides = tags.has("driezijdig") || tags.has("driezijdigehaarden") ? "Driezijdig zicht" :
    tags.has("vierzijdig") ? "Vierzijdig zicht" : tags.has("front") ? "Frontzicht" : "";
  const facts = ["Elektrisch", mount, water ? "Waterdampeffect" : "", sides].filter(Boolean);
  const description =
    mount === "Vrijstaand" ? "Een vrijstaand elektrisch model. Geef bij je adviesaanvraag door waar de haard moet komen, zodat we kunnen meedenken over een passende opstelling." :
    mount === "Inzet" ? "Een elektrische inzet. Stuur de breedte, hoogte en diepte van de opening mee als je wilt weten of dit model past." :
    mount === "Inbouw" ? "Een elektrische inbouwhaard. Kies je hem voor een cinewall? Geef de maten van je wand en tv door; het formaat van de uitsparing stemmen we op het model af." :
    "Dit elektrische model is onderdeel van de Wallmade-collectie. Stuur ons de beoogde opstelling en wandmaten als je advies wilt over het formaat of de plaatsing.";
  return { facts, description, productType: water ? "Waterdamphaard" : mount ? `${mount}model` : "Elektrische sfeerhaard" };
}

export const haardenCatalog: CatalogHaard[] = catalogData.products
  .filter((product) => product.price > 0 && isElectricFireplace(product))
  .map((product) => {
    const folder = `${safeName(product.slug || product.title) || `product-${product.id}`}-${product.id}`;
    const brand = product.vendor?.toLowerCase() === "diamondflame.nl"
      ? product.title.trim().split(/\s+/)[0] || "Wallmade"
      : product.vendor || "Wallmade";
    return {
      id: product.id,
      slug: product.slug,
      name: product.title,
      brand,
      ...describeModel(product),
      price: product.price === null ? null : product.price * 100,
      oldPrice: product.compareAtPrice === null ? null : product.compareAtPrice * 100,
      currency: product.currency || "EUR",
      images: product.images.map((url, i) => `/haarden/${folder}/${String(i + 1).padStart(2, "0")}.${imageExtension(url)}`),
      available: product.available,
      variants: product.variants,
    };
  });

export const haardenBrands = [...new Set(haardenCatalog.map(({ brand }) => brand))].sort((a, b) => a.localeCompare(b, "nl"));

export const haardenCards: HaardenCard[] = haardenCatalog.map(({ id, slug, name, brand, productType, price, oldPrice, available, images }) => ({
  id, slug, name, brand, productType, price, oldPrice, available, image: images[0] ?? null,
}));

export function getHaardBySlug(slug: string) {
  return haardenCatalog.find((product) => product.slug === slug);
}
