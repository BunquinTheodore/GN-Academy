"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  decideSiteBackground,
  type BackgroundCapabilities,
} from "@/lib/site-background-policy";

interface NetworkInformationLike {
  readonly saveData?: boolean;
}

function readCapabilities(): BackgroundCapabilities {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: NetworkInformationLike;
  };
  return {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches,
    saveData: nav.connection?.saveData === true,
    deviceMemory: nav.deviceMemory,
    hardwareConcurrency: nav.hardwareConcurrency,
  };
}

/** One wave, periodic over 720px so the CSS loop has no seam. */
function wave(y: number, amplitude: number) {
  let d = `M0 ${y} Q180 ${y - amplitude} 360 ${y}`;
  for (let x = 720; x <= 2880; x += 360) d += ` T${x} ${y}`;
  return d;
}

const LINES = Array.from({ length: 12 }, (_, i) =>
  // Rounded: Math.sin can differ in the last digit between server and
  // browser, which made the path a hydration mismatch.
  wave(120 + i * 64, Math.round((70 + 55 * Math.sin(i * 0.9)) * 100) / 100),
);

/**
 * Sitewide background: thin wave lines behind the public pages. SVG plus one
 * CSS transform, so it costs no main-thread work. Mounted once in the root
 * layout, so route changes never restart it.
 */
export function SiteBackground() {
  const pathname = usePathname();
  const [caps, setCaps] = useState<BackgroundCapabilities | null>(null);

  useEffect(() => setCaps(readCapabilities()), []);

  // Until capabilities are known, assume the safe static case.
  const mode = decideSiteBackground(
    pathname,
    caps ?? {
      reducedMotion: true,
      saveData: false,
      deviceMemory: undefined,
      hardwareConcurrency: undefined,
    },
  );

  if (mode === "none") return null;

  return (
    <div
      aria-hidden="true"
      data-site-background={mode}
      className="gn-site-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="gn-waves"
        viewBox="0 0 2880 960"
        preserveAspectRatio="xMinYMid slice"
      >
        {LINES.map((d) => (
          <path key={d} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </div>
  );
}
