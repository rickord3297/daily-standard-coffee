import { AddToCartButton } from "@/components/AddToCartButton";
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
    <article className="group flex h-full min-h-[24rem] flex-col items-stretch bg-surface text-left transition-[background-color,box-shadow] duration-300 ease-out hover:bg-card-hover sm:min-h-[26rem] md:min-h-[28rem]">
      <div className="flex-[7] flex min-h-0 min-h-[14rem] flex-col border-b border-white/10 sm:min-h-[16rem]">
        <div className="relative min-h-0 flex-1 overflow-hidden bg-page">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote Supabase + Unsplash */}
          <img
            src={resolvedSrc}
            alt=""
            className="h-full min-h-[14rem] w-full object-cover contrast-[1.12] saturate-[1.05] transition-transform duration-500 ease-out will-change-transform group-hover:scale-105 sm:min-h-[16rem]"
          />
          {!imageUrl ? (
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-page/95 via-page/40 to-transparent p-4 pt-20">
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.28em] text-bone/90">
                &gt;&gt;&gt; Placeholder — {showProtein ? "Can mockup" : "Bean macro"}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex min-h-0 flex-[3] flex-col border-t border-white/10 bg-surface transition-colors duration-300 group-hover:border-white/10 group-hover:bg-card-hover">
        <div className="flex min-h-0 flex-1 flex-col items-start gap-4 overflow-auto p-6 text-left">
          <header className="w-full space-y-3 text-left">
            <h2 className="w-full break-words font-display text-[clamp(1.5rem,3.5vw,2.25rem)] uppercase leading-[0.92] tracking-[-0.02em] text-bone">
              {product.name}
            </h2>
            <p className="font-mono text-base font-bold tabular-nums tracking-[0.06em] text-bone">
              {formatPrice(product.price)}
            </p>
            {product.description ? (
              <p className="max-w-prose font-mono text-[11px] font-normal uppercase leading-relaxed tracking-[0.12em] text-muted">
                <span className="text-muted/85">&gt;&gt;&gt; </span>
                {product.description}
              </p>
            ) : null}
          </header>

          <dl className="mt-auto w-full space-y-2 border-t border-white/10 pt-4 text-left font-mono text-[10px] font-medium uppercase tracking-[0.18em]">
            {product.origin ? (
              <div className="flex flex-col gap-1">
                <dt className="text-muted">Origin</dt>
                <dd className="text-bone/95">{product.origin}</dd>
              </div>
            ) : null}
            {showRoast && product.roast_level ? (
              <div className="flex flex-col gap-1">
                <dt className="text-muted">Roast level</dt>
                <dd className="text-bone/95">{product.roast_level}</dd>
              </div>
            ) : null}
            {showProtein &&
            product.protein_grams !== null &&
            product.protein_grams !== undefined ? (
              <div className="flex flex-col gap-1">
                <dt className="text-muted">Protein (g)</dt>
                <dd className="tabular-nums text-bone/95">
                  {product.protein_grams}
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        <AddToCartButton
          productId={product.id}
          name={product.name}
          price={product.price}
        />
      </div>
    </article>
  );
}
