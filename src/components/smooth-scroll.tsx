"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Eased wheel and trackpad scrolling, and eased jumps for links to a section of this page.
 * Touch keeps native scrolling; reduced motion turns it all off.
 */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      lenis.current?.destroy();
      lenis.current = query.matches
        ? null
        : new Lenis({
            autoRaf: true,
            lerp: 0.1,
            allowNestedScroll: true,
            // Dialogs and menus lock body scroll and scroll themselves.
            prevent: (node) => node.closest('[role="dialog"], [role="listbox"], [role="menu"]') !== null,
          });
    };
    start();
    query.addEventListener("change", start);

    // Capture phase on window runs before React, so Next's Link sees the click as handled.
    const onClick = (e: MouseEvent) => {
      const scroller = lenis.current;
      if (!scroller || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
      const target = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
      if (url.hash && !target) return;
      e.preventDefault();
      if (url.hash !== location.hash) history.pushState(history.state, "", url.hash || url.pathname + url.search);
      if (!target) return scroller.scrollTo(0);
      scroller.scrollTo(target);
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };
    window.addEventListener("click", onClick, true);

    return () => {
      query.removeEventListener("change", start);
      window.removeEventListener("click", onClick, true);
      lenis.current?.destroy();
      lenis.current = null;
    };
  }, []);

  // A clicked page opens at its top. Back/forward keeps the restored position.
  const popped = useRef(false);
  const firstLoad = useRef(true);
  useEffect(() => {
    const onPop = () => (popped.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const keep = firstLoad.current || popped.current;
    firstLoad.current = false;
    popped.current = false;
    // stop() cancels in-flight momentum; scrollTo alone returns early when its target already matches.
    lenis.current?.stop();
    const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (!keep && target) target.scrollIntoView();
    // Also resets Lenis's own scroll target, or leftover momentum drags the new page down.
    const top = keep || target ? window.scrollY : 0;
    if (!keep && !target) window.scrollTo(0, 0);
    lenis.current?.resize();
    lenis.current?.start();
    lenis.current?.scrollTo(top, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
