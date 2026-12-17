"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * A page skeleton and progress line, shown from the moment an internal link is
 * clicked until the new route renders. Server-rendered routes (and first compiles in dev) can
 * take a second, and without this the click looks like it did nothing.
 */
export function NavProgress() {
  const pathname = usePathname();
  const [from, setFrom] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    // Capture phase: Next's Link calls preventDefault before a bubble listener runs.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (url.pathname.startsWith("/api/")) return;
      setFrom(location.pathname);
      clearTimeout(timer);
      // Safety net for a navigation that never completes.
      timer = setTimeout(() => setFrom(null), 15_000);
    };
    window.addEventListener("click", onClick, true);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => setFrom(null), [pathname]);

  if (from === null) return null;
  return (
    <div aria-hidden>
      <div className="gn-nav-progress" />
      <div className="gn-nav-skeleton">
        <div>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
