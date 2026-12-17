"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
] as const;

/**
 * A two-way theme switch: light or dark. Dark is the default (see
 * theme-provider.tsx).
 *
 * Nothing renders until after mount. The server has no idea which theme the
 * visitor prefers, so drawing the highlighted state before hydration would
 * light up the wrong option and then jump.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => setMounted(true), []);

  function changeTheme(value: string, origin: HTMLElement | null) {
    const root = document.documentElement;
    if (
      value === theme ||
      !origin ||
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return setTheme(value);
    }
    const r = origin.getBoundingClientRect();
    root.style.setProperty("--gn-wipe-x", `${r.left + r.width / 2}px`);
    root.style.setProperty("--gn-wipe-y", `${r.top + r.height / 2}px`);
    root.dataset.themeWipe = "";
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(value));
      // next-themes applies the class in an effect; the snapshot needs it now.
      root.classList.remove("light", "dark");
      root.classList.add(value);
    });
    transition.finished.finally(() => delete root.dataset.themeWipe);
  }

  if (!mounted) {
    return (
      <div
        aria-hidden
        className={cn("h-12 w-[5.625rem] rounded-full min-[1120px]:h-[34px] min-[1120px]:w-[62px] border border-border", className)}
      />
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-border p-[3px]",
        className,
      )}
    >
      {OPTIONS.map((option, index) => {
        const Icon = option.icon;
        const active = theme === option.value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={option.label}
            title={option.label}
            // Roving tabindex: only the checked option sits in the page's
            // tab order, as the ARIA APG radiogroup pattern requires. Arrow
            // keys move focus (and selection) between the other options
            // instead of leaving all three independently tabbable.
            tabIndex={active ? 0 : -1}
            onClick={(e) => changeTheme(option.value, e.currentTarget)}
            onKeyDown={(e) => {
              if (
                e.key !== "ArrowRight" &&
                e.key !== "ArrowDown" &&
                e.key !== "ArrowLeft" &&
                e.key !== "ArrowUp"
              ) {
                return;
              }
              e.preventDefault();
              const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
              const nextIndex =
                (index + (forward ? 1 : -1) + OPTIONS.length) % OPTIONS.length;
              const nextOption = OPTIONS[nextIndex];
              changeTheme(nextOption.value, buttonRefs.current[nextIndex]);
              buttonRefs.current[nextIndex]?.focus();
            }}
            className={cn(
              "flex size-10 items-center justify-center rounded-full transition-colors duration-200 min-[1120px]:size-[26px]",
              active
                ? "bg-foreground/10 text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-3.5" strokeWidth={1.6} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
