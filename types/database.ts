/**
 * Row shape for `public.products`.
 * Align these columns in Supabase; legacy `price_cents` is normalized at fetch time.
 */
export type ProductCategory = "beans" | "bean" | "cold_brew" | "merch";

export interface Product {
  id: string;
  name: string;
  /** Display amount in major units (e.g. USD dollars). */
  price: number;
  category: string;
  roast_level: string | null;
  origin: string | null;
  protein_grams: number | null;
  /** Short editorial / sensory line (optional). */
  description: string | null;
}
