"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

/**
 * Mirrors the desktop nav's rule in site-nav.tsx: exact match, except a
 * link like /verify should stay active for its sub-pages (e.g.
 * /verify/[code]) too.
 */
function isNavLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * The public nav is a horizontal bar that only fits from 1120px up (see
 * header.tsx). Below that — the whole phone range and the 768px tablet
 * target — this renders instead: a hamburger button that opens a slide-down
 * sheet with the same links, so Questions/Verification/Speaker booking are
 * never only reachable by scrolling to the footer. The CTA button already
 * sits next to this in the header, so it isn't repeated here.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);

  // Escape or a tap outside closes the sheet, the same as every GN site menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div ref={root} className="min-[1120px]:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-[background-color,scale] duration-200 hover:bg-accent active:scale-90"
      >
        <span aria-hidden className="relative block h-3.5 w-5">
          {[
            open ? "top-1.5 rotate-45" : "top-0",
            open ? "top-1.5 scale-x-0 opacity-0" : "top-1.5",
            open ? "top-1.5 -rotate-45" : "top-3",
          ].map((state, i) => (
            <span
              key={i}
              className={cn(
                "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                state,
              )}
            />
          ))}
        </span>
      </button>

      <div
        id="mobile-nav-panel"
        className={cn(
          "absolute inset-x-0 top-full z-40 grid border-b bg-background transition-[grid-template-rows,visibility,border-color,box-shadow] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          open
            ? "visible grid-rows-[1fr] border-border shadow-lg"
            : "invisible grid-rows-[0fr] border-transparent",
        )}
      >
        {/* Capped to the screen under the header so short phones can scroll the sheet. */}
        <div className={cn("min-h-0 overflow-hidden", open && "max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain")}>
        <nav aria-label="Main" className="flex flex-col px-5 py-3">
          {nav.links.map((link, index) => {
            const active = isNavLinkActive(pathname, link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={open}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                style={{ transitionDelay: open ? `${80 + index * 60}ms` : "0ms" }}
                className={cn(
                  "relative rounded-full px-3 py-3 pl-4 font-ui text-sm font-medium tracking-[0.05em] uppercase transition duration-300 motion-reduce:transition-none",
                  open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-accent hover:text-primary",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary transition-transform duration-300 ease-out motion-reduce:transition-none",
                    active ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
                  )}
                />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="mx-5 flex items-center justify-between border-t border-border py-3 pl-4">
          <span className="font-ui text-sm font-medium tracking-[0.05em] uppercase">
            Theme
          </span>
          <ThemeToggle />
        </div>
        </div>
      </div>
    </div>
  );
}
