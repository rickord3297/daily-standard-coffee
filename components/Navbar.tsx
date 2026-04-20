import Link from "next/link";

export type ShopCategoryFilter = "beans" | "cold_brew" | "merch" | null;

function navItemClass(active: boolean) {
  const base =
    "group flex items-baseline gap-3 border py-3 pl-4 pr-3 text-left transition-colors";
  if (active) {
    return `${base} border-accent bg-surface text-white shadow-[inset_3px_0_0_0_#ff5f1f]`;
  }
  return `${base} border-white/20 text-white hover:border-accent-cream/60 hover:bg-surface`;
}

function NavIndex({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      className={
        active
          ? "min-w-[1.25rem] font-mono text-[10px] font-medium tabular-nums text-accent"
          : "min-w-[1.25rem] font-mono text-[10px] tabular-nums text-muted group-hover:text-accent-cream"
      }
    >
      {children}
    </span>
  );
}

type NavbarProps = {
  activeCategory: ShopCategoryFilter;
};

export function Navbar({ activeCategory }: NavbarProps) {
  return (
    <header className="flex w-full shrink-0 flex-col border-b border-white/25 md:w-[min(20rem,100%)] md:border-b-0 md:border-r md:border-white/25">
      <Link
        href="/"
        className="group border-b border-white/25 p-5 transition-colors hover:border-accent-cream/50 hover:bg-surface"
      >
        <span className="block font-display text-[clamp(2.5rem,8vw,3.75rem)] leading-[0.85] uppercase text-white">
          Daily
          <br />
          Standard
        </span>
        <span className="mt-3 block font-mono text-[10px] font-medium uppercase tracking-[0.35em] text-muted group-hover:text-accent-cream">
          Coffee — Roastery
        </span>
      </Link>

      <p className="border-b border-white/25 px-5 py-3 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.2em] text-muted">
        Get freshly roasted. Left-aligned supply. No decoration.
      </p>

      <nav className="flex flex-col gap-0 p-4 md:flex-1 md:p-5" aria-label="Primary">
        <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.35em] text-muted">
          Shop
        </p>
        <ul className="flex flex-col gap-2">
          <li>
            <Link
              href="/?category=beans"
              className={navItemClass(activeCategory === "beans")}
              aria-current={activeCategory === "beans" ? "page" : undefined}
            >
              <NavIndex active={activeCategory === "beans"}>01</NavIndex>
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em]">
                Shop Beans
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/?category=cold_brew"
              className={navItemClass(activeCategory === "cold_brew")}
              aria-current={
                activeCategory === "cold_brew" ? "page" : undefined
              }
            >
              <NavIndex active={activeCategory === "cold_brew"}>02</NavIndex>
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em]">
                Cold Brew Cans
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/?category=merch"
              className={navItemClass(activeCategory === "merch")}
              aria-current={activeCategory === "merch" ? "page" : undefined}
            >
              <NavIndex active={activeCategory === "merch"}>03</NavIndex>
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em]">
                Merch
              </span>
            </Link>
          </li>
          <li>
            <Link href="/#process" className={navItemClass(false)}>
              <NavIndex active={false}>04</NavIndex>
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em]">
                Our Process
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
