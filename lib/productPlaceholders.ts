/** High-quality Unsplash stand-ins — swap for production art / photography. */

export const PLACEHOLDER_BY_CATEGORY: Record<string, string> = {
  bean: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&q=88&w=1800",
  beans: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&q=88&w=1800",
  cold_brew:
    "https://images.unsplash.com/photo-1629203851122-3726ecdf0e29?auto=format&q=88&w=1800",
  merch:
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&q=88&w=1800",
};

const DEFAULT =
  "https://images.unsplash.com/photo-1447933601403-0e9988dc3867?auto=format&q=88&w=1800";

export function placeholderImageForCategory(category: string): string {
  const key = category.toLowerCase();
  return PLACEHOLDER_BY_CATEGORY[key] ?? DEFAULT;
}
