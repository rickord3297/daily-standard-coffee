import Image from "next/image";
import { Navbar, type ShopCategoryFilter } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/database";
import { supabase } from "@/utils/supabaseClient";

function pickPrice(row: Record<string, unknown>): number {
  const asNum = (v: unknown): number | null => {
    if (typeof v === "number" && !Number.isNaN(v)) return v;
    if (typeof v === "string" && v.trim() !== "") {
      const n = parseFloat(v);
      return Number.isNaN(n) ? null : n;
    }
    return null;
  };

  const cents = asNum(row.price_cents);
  if (cents != null) return cents / 100;

  for (const key of [
    "price",
    "unit_price",
    "amount",
    "retail_price",
    "sale_price",
  ] as const) {
    const v = asNum(row[key]);
    if (v != null) return v;
  }

  return 0;
}

function normalizeProduct(row: Record<string, unknown>): Product {
  const proteinRaw = row.protein_grams;
  let protein_grams: number | null = null;
  if (typeof proteinRaw === "number" && !Number.isNaN(proteinRaw)) {
    protein_grams = proteinRaw;
  } else if (typeof proteinRaw === "string" && proteinRaw !== "") {
    const n = parseFloat(proteinRaw);
    protein_grams = Number.isNaN(n) ? null : n;
  }

  const desc =
    row.description != null && String(row.description).trim() !== ""
      ? String(row.description)
      : null;

  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    price: pickPrice(row),
    category: String(row.category ?? ""),
    roast_level: row.roast_level != null ? String(row.roast_level) : null,
    origin: row.origin != null ? String(row.origin) : null,
    protein_grams,
    description: desc,
  };
}

function parseCategoryParam(
  raw: string | string[] | undefined,
): ShopCategoryFilter {
  if (!raw || Array.isArray(raw)) return null;
  if (raw === "beans" || raw === "cold_brew" || raw === "merch") return raw;
  return null;
}

type PageProps = {
  searchParams?: Promise<{ category?: string | string[] }>;
};

/** Steam / atmosphere — sits behind hero headline (high contrast, knocked out via blend). */
const HERO_SMOKE_SRC =
  "https://images.unsplash.com/photo-1511920170733-23dbf28792fa?auto=format&q=82&w=2400";
/** Vibe strip — dark roasted bean landscape. */
const VIBE_BEANS_SRC =
  "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&q=85&w=2400";

export default async function Home({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : {};
  const category = parseCategoryParam(sp.category);

  let query = supabase.from("products").select("*").order("name");

  if (category === "beans") {
    query = query.in("category", ["beans", "bean"]);
  } else if (category === "cold_brew" || category === "merch") {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  const rows = data ?? [];
  const products = rows.map((row) => ({
    product: normalizeProduct(row as Record<string, unknown>),
    imageUrl: (row as { image_url?: string | null }).image_url ?? null,
  }));

  const sectionKicker =
    category === "beans"
      ? "Shop / Beans"
      : category === "cold_brew"
        ? "Shop / Cold brew"
        : category === "merch"
          ? "Shop / Merch"
          : "Shop / All releases";

  const sectionTitle =
    category === "beans"
      ? "The lineup"
      : category === "cold_brew"
        ? "Coffee cold"
        : category === "merch"
          ? "Uniforms & extras"
          : "Shop — All";

  const shopHeadingClass =
    category === null
      ? "mt-3 font-display uppercase leading-[0.95] tracking-[0.02em] text-[clamp(2rem,7vw,3.75rem)] text-white"
      : "mt-3 font-display text-[clamp(1.65rem,4vw,2.5rem)] uppercase leading-[0.95] tracking-[0.02em] text-white";

  return (
    <div className="flex min-h-full flex-col md:flex-row">
      <Navbar activeCategory={category} />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Hero “moment” — separate scale + editorial serif vs. shop header below */}
        <section className="relative isolate min-h-[min(88vh,44rem)] border-b border-white/25 md:min-h-[min(85vh,52rem)]">
          <div className="absolute inset-0">
            <Image
              src={HERO_SMOKE_SRC}
              alt=""
              fill
              className="object-cover object-center brightness-110 contrast-125 saturate-110"
              sizes="100vw"
              priority
              quality={88}
            />
            <div className="absolute inset-0 bg-page/82" />
            <div className="absolute inset-0 bg-gradient-to-t from-page via-page/40 to-transparent" />
          </div>

          <div className="relative z-10 flex min-h-[min(88vh,44rem)] flex-col justify-end px-4 pb-14 pt-24 md:min-h-[min(85vh,52rem)] md:px-10 md:pb-20 md:pt-28">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.4em] text-white">
              Daily Standard — Roastery
            </p>

            <div className="mt-8 max-w-[min(100%,56rem)] mix-blend-difference">
              <h1 className="text-white">
                <span className="block font-display text-[clamp(3.75rem,16vw,10.5rem)] leading-[0.82] uppercase tracking-[0.02em]">
                  Stay high
                </span>
                <span className="mt-4 block pl-0 font-editorial text-[clamp(1.85rem,5.5vw,3.25rem)] font-normal italic leading-[1.05] tracking-[-0.02em] md:pl-16">
                  on our supply
                </span>
              </h1>
            </div>

            <p className="relative z-20 mt-10 max-w-xl font-sans text-sm font-normal leading-relaxed text-muted md:text-base">
              Intellectually honest coffee, forced into a grid. No gradients, no
              radius, no apologies — just bags, cans, and merch with something to
              say.
            </p>
          </div>
        </section>

        <header className="flex flex-col gap-3 border-b border-white/25 bg-page px-4 py-8 md:flex-row md:items-end md:justify-between md:px-10 md:py-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
              {sectionKicker}
            </p>
            <p className="mt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.38em] text-accent-cream">
              Now pouring
            </p>
            <h2 className={shopHeadingClass}>{sectionTitle}</h2>
          </div>
          <p className="max-w-md font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-muted md:text-right">
            Alert &gt;&gt;&gt; New drops stack here. Prices in USD. Specs in mono.
          </p>
        </header>

        <section
          className="relative aspect-[21/9] min-h-[11rem] w-full max-h-[36vh] border-b border-white/25 md:min-h-[14rem] md:max-h-[40vh]"
          aria-label="Roasted coffee macro"
        >
          <Image
            src={VIBE_BEANS_SRC}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            quality={90}
          />
          <div className="pointer-events-none absolute inset-0 bg-page/30" />
        </section>

        <main className="flex-1 bg-page px-4 py-10 md:px-10 md:py-12">
          {error ? (
            <p
              className="border border-white/25 p-4 font-mono text-sm text-red-400"
              role="alert"
            >
              {error.message}
            </p>
          ) : products.length === 0 ? (
            <div className="max-w-lg border border-white/25 bg-surface p-6 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.8)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                &gt;&gt;&gt; Empty set
              </p>
              <p className="mt-3 font-mono text-sm uppercase leading-relaxed tracking-wider text-muted">
                No SKUs in this channel. Seed Supabase or switch nav — the grid
                is hungry.
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-8">
              {products.map(({ product, imageUrl }) => (
                <li
                  key={product.id}
                  className="border border-white/15 bg-surface/30"
                >
                  <ProductCard product={product} imageUrl={imageUrl} />
                </li>
              ))}
            </ul>
          )}
        </main>

        <section
          id="process"
          className="border-t border-white/25 bg-page px-4 py-14 md:px-10 md:py-16"
          aria-labelledby="process-heading"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted">
            04 / Manifesto
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] uppercase leading-[0.95] tracking-[0.02em] text-white"
          >
            Our process
          </h2>
          <div className="mt-8 max-w-3xl space-y-6 border border-white/20 bg-surface/40 p-6 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.75)] md:p-8">
            <p className="font-sans text-base font-normal leading-relaxed text-muted md:text-lg">
              In a world driven by defaults and safe templates, we are the
              resistance rooted in craft and clarity. A small roasting family
              fueled by community — delivering coffee that doesn&apos;t hide
              behind decoration.
            </p>
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-muted">
              &gt;&gt;&gt; Source with intent. Roast on proof, not vibes. Ship it
              like a record drop — loud cover, honest liner notes.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
