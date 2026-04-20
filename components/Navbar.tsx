import Link from "next/link";

export type ShopCategoryFilter = "beans" | "cold_brew" | "merch" | null;

function navItemClass(active: boolean) {
  const base =
    "group flex items-baseline gap-3 border border-white/10 bg-surface/40 py-3 pl-4 pr-3 text-left text-bone transition-[background-color,border-color,color] duration-200";
  if (active) {
    return `${base} border-white/20 bg-card-hover hover:border-white/25`;
  }
  return `${base} hover:border-white/20 hover:bg-card-hover hover:text-bone`;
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
          ? "min-w-[1.25rem] font-mono text-[10px] font-semibold tabular-nums text-bone transition-colors group-hover:text-bone"
          : "min-w-[1.25rem] font-mono text-[10px] tabular-nums text-muted transition-colors group-hover:text-bone"
      }
    >
      {children}
    </span>
  );
}

type NavbarProps = {
  activeCategory: ShopCategoryFilter;
  /** True when the dedicated /process page is active. */
  processActive?: boolean;
};

export function Navbar({ activeCategory, processActive = false }: NavbarProps) {
  return (
    <header className="flex w-full shrink-0 flex-col border-b border-white/10 md:sticky md:top-0 md:h-dvh md:max-h-dvh md:w-[min(18.5rem,100%)] md:shrink-0 md:overflow-y-auto md:border-b-0 md:border-r md:border-white/10">
      <Link
        href="/"
        className="group border-b border-white/10 p-3 transition-[border-color,background-color] duration-200 hover:border-white/15 hover:bg-surface/25 md:p-4"
      >
        <span className="block font-display text-[min(10vw,2.65rem)] leading-[0.88] uppercase text-bone md:text-[min(6.5vw,2.85rem)]">
          Daily
          <br />
          Standard
        </span>
        <span className="mt-1.5 block font-mono text-[9px] font-medium uppercase tracking-[0.32em] text-muted md:mt-2 md:text-[10px] md:tracking-[0.35em]">
          Coffee — Roastery
        </span>
      </Link>

      <p className="border-b border-white/10 px-3 py-2 font-mono text-[9px] font-medium uppercase leading-snug tracking-[0.18em] text-muted md:px-4 md:py-2.5 md:text-[10px] md:tracking-[0.2em]">
        Utilitarian supply. // Est. 2025.
      </p>

      <nav className="flex flex-col gap-0 p-2 md:p-4" aria-label="Primary">
        <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.35em] text-muted md:mb-3">
          Shop by department
        </p>
        <ul className="flex flex-col gap-2">
          <li>
            <Link
              href="/?category=beans"
              className={navItemClass(activeCategory === "beans")}
              aria-current={activeCategory === "beans" ? "page" : undefined}
            >
              <NavIndex active={activeCategory === "beans"}>01</NavIndex>
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors group-hover:text-bone">
                The Beans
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
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors group-hover:text-bone">
                The Cans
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
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors group-hover:text-bone">
                The Merch
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/process"
              className={navItemClass(processActive)}
              aria-current={processActive ? "page" : undefined}
            >
              <NavIndex active={processActive}>04</NavIndex>
              <span className="font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors group-hover:text-bone">
                Our Process
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
