import type { MouseEventHandler, ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * The primary sign-up / enroll call to action. Same liquid-metal treatment as
 * the default Button (`.button-metal` in globals.css), as a thin, server-safe
 * link with no client JavaScript.
 */
export type SignUpCtaSize = "md" | "lg";

export interface SignUpCtaProps {
  href: string;
  children?: ReactNode;
  size?: SignUpCtaSize;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export const DEFAULT_SIGN_UP_LABEL = "Get started free";

const SIZE_CLASSES: Record<SignUpCtaSize, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-7 text-base",
};

export function SignUpCta({
  href,
  children = DEFAULT_SIGN_UP_LABEL,
  size = "lg",
  className,
  onClick,
}: SignUpCtaProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "button-metal sign-up-cta relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-ui font-medium whitespace-nowrap",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {children}
    </Link>
  );
}
