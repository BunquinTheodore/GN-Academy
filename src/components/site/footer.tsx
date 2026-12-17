import Image from "next/image";
import Link from "next/link";
import { footer, site } from "@/content/site";

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground sm:min-h-9";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto w-full max-w-6xl px-4 pt-12 pb-6 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/brand/gn-academy-logo-mark.png"
                alt=""
                width={345}
                height={258}
                className="h-11 w-auto rounded-lg bg-black"
              />
              <span className="translate-y-[0.12em] font-display text-xl">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-[30ch] text-sm text-muted-foreground">
              {footer.blurb}
            </p>
            <p className="mt-5 w-fit rounded-[1.25rem] rounded-bl-md bg-brand px-4 py-2 font-ui text-sm font-medium text-brand-foreground">
              {site.tagline}
            </p>
          </div>
          {footer.columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="font-ui text-sm font-semibold">{col.heading}</p>
              <ul className="mt-1 flex flex-col">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs text-muted-foreground">{footer.legalLine}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {footer.legal.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
