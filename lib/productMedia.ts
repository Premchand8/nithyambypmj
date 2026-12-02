import type { Product } from "@/lib/types";
import { products } from "@/lib/products";

/** Curated multi-angle galleries for Concept B (preview) */
export const ANGLE_SETS: Record<string, string[]> = {
  p1: [
    "/references/01.webp",
    "/references/SIDL923050.webp",
    "/references/SIDL896748.webp",
    "/references/SIDL909767.webp",
  ],
  p2: [
    "/references/04.webp",
    "/references/heroes/brand-hero-jhoola.jpg",
    "/references/heroes/hero-d-jhoola-lifestyle.jpg",
    "/references/SACS913290.webp",
  ],
  p3: [
    "/references/SIDL909767.webp",
    "/references/SIDL902558.webp",
    "/references/SIDL973323.webp",
    "/references/SIDE800414.webp",
  ],
  p4: [
    "/references/SGFT920794.webp",
    "/references/SGFT1101523.webp",
    "/references/SBOX958436.webp",
    "/references/SDPM870064.webp",
  ],
};

const FALLBACK_ANGLES = [
  "/references/02.webp",
  "/references/03.webp",
  "/references/07.webp",
  "/references/SLMP856542.webp",
  "/references/SBOX958436.webp",
  "/references/SIDE800340.webp",
];

export function getProductAngles(product: Product): string[] {
  const curated = ANGLE_SETS[product.id];
  if (curated?.length) return curated.slice(0, 4);

  const extras = products
    .filter((p) => p.id !== product.id)
    .map((p) => p.image)
    .concat(FALLBACK_ANGLES)
    .filter((src, i, arr) => src !== product.image && arr.indexOf(src) === i)
    .slice(0, 3);

  return [product.image, ...extras].slice(0, 4);
}

/** Preview product film - replace with real SKU reel when available */
export const PRODUCT_VIDEO_EMBED =
  "https://www.youtube.com/embed/ScMzIvxBSi4?rel=0";

export type ProductSpecs = {
  purity: string;
  size: string;
  weightGrams: number;
};

export function getProductSpecs(product: Product): ProductSpecs {
  const index = Math.max(
    0,
    products.findIndex((p) => p.id === product.id),
  );
  return {
    purity: index % 3 === 0 ? "925 Sterling" : "999 Fine silver",
    size: index % 2 === 0 ? "Standard" : "Compact",
    weightGrams: Number((45 + (index % 8) * 12.5).toFixed(1)),
  };
}

export const DELIVERY_COPY = "Estimated delivery in 7-10 days";
