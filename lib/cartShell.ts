/**
 * Client-side cart stub — persists to sessionStorage and emits a window event
 * so checkout (Shopify, Stripe, etc.) can subscribe without refactoring UI.
 */
export type CartLinePayload = {
  productId: string;
  name: string;
  /** USD, dollars (not cents) — matches Product.price */
  price: number;
  quantity: number;
};

const STORAGE_KEY = "dsc_cart_lines";

export function readCartShell(): CartLinePayload[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as CartLinePayload[]) : [];
  } catch {
    return [];
  }
}

export function addToCartShell(line: CartLinePayload): CartLinePayload[] {
  const next = [...readCartShell(), { ...line, quantity: Math.max(1, line.quantity) }];
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* quota / private mode */
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<CartLinePayload>("daily-standard:cart-add", { detail: line }),
    );
  }
  return next;
}
