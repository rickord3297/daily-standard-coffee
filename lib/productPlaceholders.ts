/** Large, high-contrast Unsplash stand-ins — swap for production photography. */

export const PLACEHOLDER_BY_CATEGORY: Record<string, string> = {
  bean: "https://images.unsplash.com/photo-1587734190503-1eefeadf7168?auto=format&fit=crop&q=88&w=2400",
  beans: "https://images.unsplash.com/photo-1587734190503-1eefeadf7168?auto=format&fit=crop&q=88&w=2400",
  cold_brew:
    "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=88&w=2400",
  merch:
    "https://images.unsplash.com/photo-1523381210438-271e8be1f52b?auto=format&fit=crop&q=88&w=2400",
};

const DEFAULT =
  "https://images.unsplash.com/photo-1587734190503-1eefeadf7168?auto=format&fit=crop&q=88&w=2400";

export function placeholderImageForCategory(category: string): string {
  const key = category.toLowerCase();
  return PLACEHOLDER_BY_CATEGORY[key] ?? DEFAULT;
}
