/**
 * Brand tokens from Nithyam Brand Guidelines (PMJ) + product photography.
 *
 * Guidelines:
 * - Primary navy #181049 (cover / logo fields); logo indigo #302850
 * - Logo: white on navy; navy on white or silver (never white on silver)
 * - Brand font: Baskerville (Regular + Italic); alternative: Trajan Pro → Cinzel
 * - Pattern: ornate lotus motif - light grey on white, or tone-on-tone on navy
 * - Mood: oxidised silver, burgundy/maroon velvet, peach cream, royal blue,
 *   terracotta, rose petals, peacock accents, aged gold/brass
 * - Messaging: "Handcrafted Silver by PMJ Jewels" · "Silver, crafted to perfection."
 */

export const brand = {
  name: "Nithyam",
  parentLine: "Handcrafted Silver by PMJ Jewels",
  shortParent: "by PMJ Jewels",
  tagline: "Silver, crafted to perfection.",
  logos: {
    lightOnBlack: "/references/nithyam_logo_final_9jul-1.png",
    indigoOnBlack: "/references/nithyam_logo_final_9jul-2.png",
    light: "/references/nithyam_logo_white.png",
    indigo: "/references/nithyam_logo_indigo.png",
  },
  patterns: {
    light: "/brand/pattern-light-tile.png",
    navy: "/brand/pattern-navy-tile.png",
  },
  /** Guideline + photography-derived tokens */
  colours: {
    navy: "#181049",
    navyDeep: "#120B36",
    indigo: "#302850",
    black: "#0A0A0A",
    charcoal: "#161616",
    silver: "#C0C0C8",
    silverMuted: "#8A8A92",
    silverFoil: "#D8D8DE",
    oxidized: "#6E6E74",
    mist: "#F3F1F2",
    paper: "#FAF8F7",
    peach: "#F5E6D8",
    cream: "#F7F0E8",
    burgundy: "#5C1520",
    burgundyDeep: "#3D0E16",
    maroon: "#6B1C28",
    rose: "#D4A5A5",
    roseDeep: "#C4898E",
    crimson: "#9B1C2E",
    terracotta: "#B85A2A",
    gold: "#B8883A",
    goldSoft: "#E8C17A",
    royal: "#1E3A8A",
    peacock: "#0E7490",
    gemEmerald: "#1F6B4F",
  },
  /**
   * Per-concept palettes (A-D) - distinct emphases, all grounded in the guidelines.
   */
  conceptPalettes: {
    A: {
      label: "Classic Luxury",
      bg: "#181049",
      surface: "#120B36",
      fg: "#F4F4F6",
      muted: "rgba(244,244,246,0.6)",
      accent: "#C0C0C8",
      accentSoft: "#E8C17A",
      metal: "#C0C0C8",
    },
    B: {
      label: "Modern Minimal",
      bg: "#FAF8F7",
      surface: "#FFFFFF",
      fg: "#161616",
      muted: "#6B6B73",
      accent: "#181049",
      accentSoft: "#302850",
      metal: "#8A8A92",
    },
    C: {
      label: "Premium Editorial",
      bg: "#0E0E12",
      surface: "#16161C",
      fg: "#EDEDED",
      muted: "rgba(237,237,237,0.55)",
      accent: "#C0C0C8",
      accentSoft: "#5C1520",
      metal: "#C0C0C8",
    },
    D: {
      label: "Contemporary Indian",
      bg: "#5C1520",
      surface: "#3D0E16",
      fg: "#F8F4EC",
      muted: "#E8D5D0",
      accent: "#E8C17A",
      accentSoft: "#C0C0C8",
      floral: "#D4A5A5",
      metal: "#C0C0C8",
    },
  },
  /** Dummy contact for preview UI only */
  placeholders: {
    whatsapp: "919063235406",
    whatsappDisplay: "+91 90632 35406",
    email: "hello@nithyam.example",
    phone: "+91 90632 35406",
    city: "Hyderabad, India",
  },
} as const;

export const designs = [
  {
    id: "A" as const,
    label: "Classic Luxury",
    subtitle: "Brand navy · Baskerville · silver foil accents",
  },
  {
    id: "B" as const,
    label: "Modern Minimal",
    subtitle: "White field · lotus pattern · navy mark",
  },
  {
    id: "C" as const,
    label: "Premium Editorial",
    subtitle: "Magazine masthead · Trajan caps · lookbook",
  },
  {
    id: "D" as const,
    label: "Contemporary Indian",
    subtitle: "Burgundy heritage · ritual silver · storytelling",
  },
];

export const previewPages = [
  { id: "home" as const, label: "Home" },
  { id: "shop" as const, label: "Shop" },
  { id: "product" as const, label: "Product" },
  { id: "about" as const, label: "About" },
  { id: "contact" as const, label: "Contact" },
];

export const STORAGE_KEY = "nithyam-selected-design";
