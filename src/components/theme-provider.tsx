"use client";

import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes";
import { useEffect, type ReactNode } from "react";

/** Visitors from before "System" was removed still have it in localStorage. */
function RetireSystemTheme() {
  const { theme, setTheme } = useTheme();
  useEffect(() => {
    if (theme && theme !== "light" && theme !== "dark") setTheme("dark");
  }, [theme, setTheme]);
  return null;
}

/**
 * Theme handling for the whole site.
 *
 * `attribute="class"` puts `class="dark"` on <html>, which is what the
 * `@custom-variant dark` rule in globals.css keys off. Two themes only, dark
 * by default (the GN mark is drawn for a dark plate), and whatever the visitor
 * picks is remembered.
 */
export function ThemeProvider({
  children,
  nonce,
}: {
  children: ReactNode;
  nonce?: string;
}) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      // Maps a stored "system" to dark before first paint, so it never flashes.
      value={{ light: "light", dark: "dark", system: "dark" }}
      // The colour swap during a theme change looks like a flicker on a slow
      // phone if every transition animates at once.
      disableTransitionOnChange
      // next-themes injects a small inline script before hydration so the
      // right class is on <html> before first paint (no flash of the wrong
      // theme). It renders that script itself, so it has to carry the CSP
      // nonce directly rather than through <JsonLd>-style wiring.
      nonce={nonce}
    >
      <RetireSystemTheme />
      {children}
    </NextThemeProvider>
  );
}
