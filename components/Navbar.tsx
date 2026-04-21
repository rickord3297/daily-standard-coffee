import Link from "next/link";

export type ShopCategoryFilter = "beans" | "cold_brew" | "merch" | null;

function navItemClass(active: boolean) {
  const base =
    "group flex items-baseline gap-3 border py-3 pl-4 pr-3 text-left transition-[background-color,border-color,color,box-shadow] duration-200";
  if (active) {
    return `${base} border-accent-burnt/70 bg-accent-burnt/15 text-accent-burnt shadow-[inset_0_0_0_1px_rgba(184,74,26,0.35)] hover:border-accent-burnt hover:bg-accent-burnt/25 hover:text-accent-burnt`;
  }
  return `${base} border-white/10 bg-surface/40 text-bone hover:border-white/20 hover:bg-card-hover hover:text-bone`;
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
          ? "min-w-[1.25rem] font-mono text-[10px] font-semibold tabular-nums text-inherit transition-colors"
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
  const homeActive = activeCategory === null && !processActive;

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
          Coffee / Roastery
        </span>
      </Link>

      <nav className="flex flex-col gap-0 p-2 md:p-4" aria-label="Primary">
        <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.35em] text-muted md:mb-3">
          Home &amp; shop
        </p>
        <ul className="flex flex-col gap-2">
          <li>
            <Link
              href="/"
              className={navItemClass(homeActive)}
              aria-current={homeActive ? "page" : undefined}
            >
              <NavIndex active={homeActive}>00</NavIndex>
              <span
                className={`font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors ${homeActive ? "" : "group-hover:text-bone"}`}
              >
                Home
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/?category=beans"
              className={navItemClass(activeCategory === "beans")}
              aria-current={activeCategory === "beans" ? "page" : undefined}
            >
              <NavIndex active={activeCategory === "beans"}>01</NavIndex>
              <span
                className={`font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors ${activeCategory === "beans" ? "" : "group-hover:text-bone"}`}
              >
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
              <span
                className={`font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors ${activeCategory === "cold_brew" ? "" : "group-hover:text-bone"}`}
              >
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
              <span
                className={`font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors ${activeCategory === "merch" ? "" : "group-hover:text-bone"}`}
              >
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
              <span
                className={`font-display text-lg uppercase leading-none tracking-[0.02em] transition-colors ${processActive ? "" : "group-hover:text-bone"}`}
              >
                Our Process
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
