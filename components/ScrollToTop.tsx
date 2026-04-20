"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Scroll to top on route or query changes (shop filters, /process, etc.).
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, query]);

  return null;
}
