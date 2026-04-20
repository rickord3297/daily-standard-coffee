import Image from "next/image";
import Link from "next/link";
import { Navbar, type ShopCategoryFilter } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { EDITORIAL_NEWS } from "@/lib/editorialNews";
import { placeholderCatalogForCategory } from "@/lib/placeholderProducts";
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

const PROCESS_STRIP_SRC =
  "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&q=85&w=2400";

export default async function Home({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : {};
  const category = parseCategoryParam(sp.category);

  let data: unknown[] | null = null;
  let error: { message: string } | null = null;

  if (category) {
    // public.products — category column uses enum product_category (e.g. bean, cold_brew, merch)
    let query = supabase.from("products").select("*").order("name");

    // DB enum `product_category` uses `bean` (singular), not `beans` — listing both
    // in `.in()` makes PostgREST reject the whole filter with an enum cast error.
    if (category === "beans") {
      query = query.eq("category", "bean");
    } else if (category === "cold_brew" || category === "merch") {
      query = query.eq("category", category);
    }

    const result = await query;
    data = result.data;
    error = result.error;
  }

  const rows = data ?? [];
  const fromDb = rows.map((row) => ({
    product: normalizeProduct(row as Record<string, unknown>),
    imageUrl: (row as { image_url?: string | null }).image_url ?? null,
  }));

  const products = category
    ? fromDb.length > 0
      ? fromDb
      : placeholderCatalogForCategory(category)
    : [];

  const sectionKicker =
    category === "beans"
      ? "Single-origin staples"
      : category === "cold_brew"
        ? "Functional series — RTD"
        : category === "merch"
          ? "Gear & goods"
          : "Catalog";

  const sectionTitle =
    category === "beans"
      ? "The Beans"
      : category === "cold_brew"
        ? "The Cans"
        : category === "merch"
          ? "The Merch"
          : "Shop by department";

  const shopHeadingClass =
    "mt-2 font-display text-[7vw] uppercase leading-[0.95] tracking-[-0.03em] text-bone md:mt-3 md:text-[min(7.5vw,3.75rem)]";

  const catalogHeadingClass =
    "mt-1 font-display text-[min(6.5vw,1.85rem)] uppercase leading-[0.95] tracking-[-0.03em] text-bone md:text-[min(4vw,2.25rem)]";

  return (
    <div className="flex min-h-dvh flex-col md:min-h-dvh md:flex-row">
      <Navbar activeCategory={category} />
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col md:min-h-dvh">
        {!category ? (
          <>
            <section
              className="border-b border-white/10 bg-page px-4 pt-2 pb-2 md:px-10 md:pt-3 md:pb-3"
              aria-labelledby="editorial-about-heading"
            >
              <p className="font-mono text-[8px] font-medium uppercase tracking-[0.38em] text-muted md:text-[9px]">
                About
              </p>
              <h1
                id="editorial-about-heading"
                className="mt-1 max-w-[min(100%,56rem)] font-sans text-[min(11.5vw,3.85rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em] text-bone md:mt-1.5 md:text-[min(7.25vw,4.75rem)]"
              >
                Daily Standard.
              </h1>
              <p className="mt-1.5 max-w-xl font-editorial text-[0.8125rem] font-normal italic leading-snug text-muted md:text-base">
                The standard is the story — proof over posture.
              </p>
              <div className="mt-2 max-w-2xl space-y-2 font-sans text-xs font-normal leading-relaxed text-muted md:mt-3 md:text-[0.8125rem]">
                <p>
                  We roast with an intellectually honest lens: utilitarian
                  systems, transparent sourcing, and small-batch discipline. No
                  theater — just repeatable quality you can taste and trace.
                </p>
                <p>
                  Every release is built like a technical brief: specs in mono,
                  pricing straight, and a grid that respects your time. Coffee
                  first. Decoration never.
                </p>
              </div>
            </section>

            <section
              className="border-b border-white/10 bg-page px-4 py-2 md:px-10 md:py-3"
              aria-labelledby="whats-new-heading"
            >
              <h2
                id="whats-new-heading"
                className="font-mono text-[8px] font-medium uppercase tracking-[0.38em] text-muted md:text-[9px]"
              >
                What&apos;s new
              </h2>
              <ul className="mt-1.5 divide-y divide-white/10 border-t border-white/10 md:mt-2">
                {EDITORIAL_NEWS.map((item) => (
                  <li key={`${item.date}-${item.title}`} className="py-2 first:pt-2">
                    <p className="font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-bone md:text-[11px] md:tracking-[0.16em]">
                      <time
                        className="tabular-nums text-accent"
                        dateTime={item.dateIso}
                      >
                        {item.date}
                      </time>
                      <span className="text-muted">{" // "}</span>
                      <span>
                        {item.title} — {item.description}
                      </span>
                    </p>
                    <Link
                      href={item.href}
                      className="mt-1 inline-block font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-accent underline-offset-4 hover:underline"
                    >
                      Read more
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : null}

        <header
          id="shop"
          className={`flex flex-col gap-1.5 border-b border-white/10 bg-page px-4 md:flex-row md:items-end md:justify-between md:gap-6 md:px-10 ${category ? "py-5 md:py-7" : "py-3 md:py-4"}`}
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
              {sectionKicker}
            </p>
            {category ? (
              <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.38em] text-muted md:mt-1.5">
                Now pouring
              </p>
            ) : null}
            {category ? (
              <h1 className={shopHeadingClass}>{sectionTitle}</h1>
            ) : (
              <h2 className={catalogHeadingClass}>{sectionTitle}</h2>
            )}
          </div>
          <p className="max-w-md font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-muted md:text-right">
            {category
              ? "Alert >>> New drops stack here. Prices in USD. Specs in mono."
              : "Beans, cans, merch — three lines, one roastery."}
          </p>
        </header>

        <main className="flex flex-1 flex-col bg-page px-4 py-4 md:px-10 md:py-6 lg:py-8">
          {!category ? (
            <ul className="grid grid-cols-1 gap-3 border border-white/10 bg-surface/10 p-3 sm:grid-cols-3 sm:gap-4 sm:p-4 md:gap-5 md:p-5">
              <li>
                <Link
                  href="/?category=beans"
                  className="group flex h-full min-h-[10rem] flex-col justify-between border border-white/10 bg-surface/20 p-5 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.65)] transition-[background-color,border-color] duration-200 hover:border-white/20 hover:bg-card-hover md:min-h-[11rem] md:p-6"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
                      Single-origin staples
                    </p>
                    <h3 className="mt-3 font-display text-xl uppercase leading-[0.95] tracking-[-0.02em] text-bone transition-colors group-hover:text-bone md:mt-4 md:text-2xl">
                      The Beans
                    </h3>
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted md:mt-5">
                    Bags &amp; blends →
                  </p>
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=cold_brew"
                  className="group flex h-full min-h-[10rem] flex-col justify-between border border-white/10 bg-surface/20 p-5 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.65)] transition-[background-color,border-color] duration-200 hover:border-white/20 hover:bg-card-hover md:min-h-[11rem] md:p-6"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
                      Functional series — RTD
                    </p>
                    <h3 className="mt-3 font-display text-xl uppercase leading-[0.95] tracking-[-0.02em] text-bone transition-colors group-hover:text-bone md:mt-4 md:text-2xl">
                      The Cans
                    </h3>
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted md:mt-5">
                    Cold brew &amp; protein →
                  </p>
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=merch"
                  className="group flex h-full min-h-[10rem] flex-col justify-between border border-white/10 bg-surface/20 p-5 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.65)] transition-[background-color,border-color] duration-200 hover:border-white/20 hover:bg-card-hover md:min-h-[11rem] md:p-6"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-muted">
                      Gear &amp; goods
                    </p>
                    <h3 className="mt-3 font-display text-xl uppercase leading-[0.95] tracking-[-0.02em] text-bone transition-colors group-hover:text-bone md:mt-4 md:text-2xl">
                      The Merch
                    </h3>
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted md:mt-5">
                    Caps, totes, tees →
                  </p>
                </Link>
              </li>
            </ul>
          ) : error ? (
            <p
              className="border border-white/10 p-4 font-mono text-sm text-red-400"
              role="alert"
            >
              {error.message}
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-8 border border-white/10 bg-surface/10 p-4 sm:grid-cols-2 sm:gap-10 sm:p-5 xl:grid-cols-3 xl:gap-12 xl:p-6">
              {products.map(({ product, imageUrl }) => (
                <li
                  key={product.id}
                  className="border border-white/10 bg-surface/20 shadow-[0_12px_40px_-18px_rgba(0,0,0,0.65)]"
                >
                  <ProductCard product={product} imageUrl={imageUrl} />
                </li>
              ))}
            </ul>
          )}
        </main>

        <section
          className="relative aspect-[21/9] min-h-[10rem] w-full max-h-[32vh] border-t border-b border-white/10 md:min-h-[12rem] md:max-h-[34vh]"
          aria-label="Roasted coffee"
        >
          <Image
            src={PROCESS_STRIP_SRC}
            alt=""
            fill
            className="object-cover object-center"
            sizes="100vw"
            quality={90}
          />
          <div className="pointer-events-none absolute inset-0 bg-page/35" />
        </section>
      </div>
    </div>
  );
}
