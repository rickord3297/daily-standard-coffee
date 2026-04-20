import type { Product } from "@/types/database";

/**
 * Demo catalog when Supabase has no rows — Daily Standard parent-survival lineup.
 * Order: beans (staples + overrides) → cold brew functional series → merch.
 */
export const PLACEHOLDER_PRODUCTS: Product[] = [
  // —— Single-origin beans & staples (the grounding)
  {
    id: "ph-bean-setup",
    name: 'The Setup',
    price: 22,
    category: "beans",
    roast_level: "Medium — House blend",
    origin: "Latin America blend",
    protein_grams: null,
    description:
      'The "preparatory" phase before the day begins (often 5 AM). Foundational, consistent baseline for predictable performance.',
  },
  {
    id: "ph-bean-damage",
    name: "Damage Control",
    price: 22,
    category: "beans",
    roast_level: "Dark — High-caffeine",
    origin: "Robusta-forward blend",
    protein_grams: null,
    description:
      'Rough morning or stressful project? High-intensity "re-calibration" — strong, dark, built for recovery.',
  },
  {
    id: "ph-bean-ask-mother",
    name: 'Ask Your Mother',
    price: 24,
    category: "beans",
    roast_level: "Light — High-acid",
    origin: "Rotating African single-origin",
    protein_grams: null,
    description:
      'Difficult questions, shifting answers. The complex, nuanced Standard — floral, bright, never boring.',
  },
  {
    id: "ph-bean-diaper",
    name: "Check the Diaper",
    price: 23,
    category: "beans",
    roast_level: "Medium — Natural process",
    origin: "Ethiopia or Sumatra (rotating)",
    protein_grams: null,
    description:
      'Unexpected, funky, natural. The Standard Funk — fruity, wild, full of personality.',
  },
  {
    id: "ph-bean-false-alarm",
    name: 'Standard Override No. 1: "False Alarm"',
    price: 21,
    category: "beans",
    roast_level: "Swiss Water Decaf",
    origin: "Seasonal decaf lot",
    protein_grams: null,
    description:
      "Baby woke you up, then went right back to sleep. A decaffeinated operational adjustment — full calm, zero buzz.",
  },
  {
    id: "ph-bean-sleep-training",
    name: 'Standard Override No. 2: "Sleep Training"',
    price: 21,
    category: "beans",
    roast_level: "Half-caf blend",
    origin: "Half Colombia / Half decaf",
    protein_grams: null,
    description:
      "Energy now, sleep tonight. Half-caf operational balance for parents who still need to function after bedtime.",
  },
  // —— Cold brew cans — functional series (immediate solutions)
  {
    id: "ph-can-sleepover",
    name: 'Standard Procedure No. 1: "Kids Sleepover"',
    price: 5.95,
    category: "cold_brew",
    roast_level: null,
    origin: null,
    protein_grams: 1,
    description:
      "You didn't sleep and need to get through it. Highest-caffeine concentrate to calibrate the day — survival mode.",
  },
  {
    id: "ph-can-runner",
    name: 'Standard Procedure No. 2: "We Got a Runner"',
    price: 6.5,
    category: "cold_brew",
    roast_level: null,
    origin: null,
    protein_grams: 15,
    description:
      "Chasing a toddler or knocking out errands. High-protein kinetic fuel — balanced meal in a can.",
  },
  {
    id: "ph-can-earmuffs",
    name: 'Standard Procedure No. 3: "Ear Muffs"',
    price: 5.95,
    category: "cold_brew",
    roast_level: null,
    origin: null,
    protein_grams: 2,
    description:
      "Non-compliant moments — or when you need to tune it out. Smooth, low-interference brew. Minimal bitterness. Patience.",
  },
  {
    id: "ph-can-mute",
    name: 'Standard Procedure No. 4: "Mute Button"',
    price: 5.95,
    category: "cold_brew",
    roast_level: null,
    origin: null,
    protein_grams: 1,
    description:
      "The rare quiet. Light, nuanced single-origin, lower caffeine — peace in a can.",
  },
  // —— Merch (digital-first brand gear)
  {
    id: "ph-merch-cap",
    name: 'Standard Issue: "Off Duty" Cap',
    price: 36,
    category: "merch",
    roast_level: null,
    origin: null,
    protein_grams: null,
    description: "Bone twill, low-profile. Woven patch. Declares nothing — implies everything.",
  },
  {
    id: "ph-merch-tote",
    name: "Procedure Manual Tote",
    price: 32,
    category: "merch",
    roast_level: null,
    origin: null,
    protein_grams: null,
    description: "Heavy canvas. Fits diapers, laptops, or twelve cans of Damage Control.",
  },
  {
    id: "ph-merch-tee",
    name: '"Ask Your Mother" Tee',
    price: 40,
    category: "merch",
    roast_level: null,
    origin: null,
    protein_grams: null,
    description: "Pigment-dyed black. Small chest hit. The answer to every hard question.",
  },
  {
    id: "ph-merch-mug",
    name: "Calibrated Mug — 12oz",
    price: 28,
    category: "merch",
    roast_level: null,
    origin: null,
    protein_grams: null,
    description: "Diner-weight ceramic. For The Setup — and only The Setup — before the house wakes up.",
  },
];

function categoryMatches(product: Product, filter: string | null): boolean {
  if (filter === null) return true;
  const c = product.category.toLowerCase();
  if (filter === "beans") return c === "beans" || c === "bean";
  return c === filter;
}

export function placeholderCatalogForCategory(
  filter: string | null,
): { product: Product; imageUrl: null }[] {
  return PLACEHOLDER_PRODUCTS.filter((p) => categoryMatches(p, filter)).map(
    (product) => ({ product, imageUrl: null }),
  );
}
