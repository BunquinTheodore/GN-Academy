"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nav } from "@/content/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

/**
 * Below 640px there is no room in the bar for the theme toggle and Log in,
 * so this hamburger holds them. The bar itself carries no page links any
 * more; the home page links to those pages. Sign up (or My dashboard) stays
 * in the bar next to this, so it isn't repeated here.
 */
export function MobileNav({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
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
    <div ref={root} className="sm:hidden">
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
        <div
          className={cn(
            "min-h-0 overflow-hidden",
            open &&
              "max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain",
          )}
        >
          {!signedIn && (
            <nav aria-label="Account" className="flex flex-col px-5 pt-3">
              <Link
                href={nav.login.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? "80ms" : "0ms" }}
                className={cn(
                  "rounded-full px-3 py-3 pl-4 font-ui text-sm font-medium tracking-[0.05em] uppercase transition duration-300 hover:bg-accent hover:text-primary motion-reduce:transition-none",
                  open
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-3 opacity-0",
                )}
              >
                {nav.login.label}
              </Link>
            </nav>
          )}
          <div
            className={cn(
              "mx-5 flex items-center justify-between py-3 pl-4",
              !signedIn && "border-t border-border",
            )}
          >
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
