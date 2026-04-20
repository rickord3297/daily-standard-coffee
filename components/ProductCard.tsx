import type { Product } from "@/types/database";
import { placeholderImageForCategory } from "@/lib/productPlaceholders";

function isBeanCategory(category: string) {
  const c = category.toLowerCase();
  return c === "beans" || c === "bean";
}

function isColdBrewCategory(category: string) {
  return category.toLowerCase() === "cold_brew";
}

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

type ProductCardProps = {
  product: Product;
  imageUrl?: string | null;
};

export function ProductCard({ product, imageUrl }: ProductCardProps) {
  const showRoast = isBeanCategory(product.category);
  const showProtein = isColdBrewCategory(product.category);
  const resolvedSrc = imageUrl?.trim() || placeholderImageForCategory(product.category);

  return (
    <article className="group flex h-full min-h-[28rem] flex-col bg-surface text-left text-white shadow-[0_18px_56px_-16px_rgba(0,0,0,0.85)] transition-colors duration-100 hover:bg-white hover:text-black md:min-h-[32rem]">
      <div className="flex-[7] flex min-h-0 flex-col border-b border-white/20">
        <div className="relative min-h-0 flex-1 overflow-hidden bg-page group-hover:bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote Supabase + Unsplash */}
          <img
            src={resolvedSrc}
            alt=""
            className="h-full w-full object-cover transition-[opacity,filter] duration-100 group-hover:opacity-[0.94] group-hover:brightness-[1.02]"
          />
          {!imageUrl ? (
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-page/90 to-transparent p-4 pt-16">
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.28em] text-accent-cream/90">
                &gt;&gt;&gt; Placeholder — {showProtein ? "Can mockup" : "Bean macro"}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex min-h-0 flex-[3] flex-col border-t border-white/10 bg-surface group-hover:border-black/15 group-hover:bg-white">
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-5">
          <header className="space-y-2">
            <div className="flex flex-wrap items-end justify-between gap-2 gap-y-1">
              <h2 className="max-w-[95%] font-display text-[clamp(1.5rem,3.5vw,2.25rem)] uppercase leading-[0.92] tracking-[0.02em] text-white group-hover:text-black">
                {product.name}
              </h2>
              <p className="shrink-0 font-mono text-sm font-semibold tabular-nums tracking-wide text-accent group-hover:text-accent">
                {formatPrice(product.price)}
              </p>
            </div>
            {product.description ? (
              <p className="font-mono text-[11px] font-normal uppercase leading-relaxed tracking-[0.12em] text-muted group-hover:text-black/65">
                <span className="text-muted/80 group-hover:text-black/45">
                  &gt;&gt;&gt;{" "}
                </span>
                {product.description}
              </p>
            ) : null}
          </header>

          <dl className="mt-auto space-y-2 border-t border-white/15 pt-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] group-hover:border-black/20">
            {product.origin ? (
              <div className="flex flex-col gap-1">
                <dt className="text-muted group-hover:text-black/50">Origin</dt>
                <dd className="text-white/90 group-hover:text-black/85">
                  {product.origin}
                </dd>
              </div>
            ) : null}
            {showRoast && product.roast_level ? (
              <div className="flex flex-col gap-1">
                <dt className="text-muted group-hover:text-black/50">
                  Roast level
                </dt>
                <dd className="text-white/90 group-hover:text-black/85">
                  {product.roast_level}
                </dd>
              </div>
            ) : null}
            {showProtein &&
            product.protein_grams !== null &&
            product.protein_grams !== undefined ? (
              <div className="flex flex-col gap-1">
                <dt className="text-muted group-hover:text-black/50">
                  Protein (g)
                </dt>
                <dd className="tabular-nums text-white/90 group-hover:text-black/85">
                  {product.protein_grams}
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        <button
          type="button"
          className="w-full border-t border-white/20 bg-white py-4 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-black transition-colors duration-100 group-hover:border-black group-hover:bg-black group-hover:text-white"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
