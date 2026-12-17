import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { getSessionUser } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/site/mobile-nav";
import { SiteNav } from "@/components/site/site-nav";

/**
 * The public header knows whether you are signed in, because the catalogue
 * moved behind the login: offering "Create free account" to someone who
 * already has one, with no way back to their dashboard, is the kind of small
 * wrongness that makes a site feel unmaintained.
 */
export async function SiteHeader() {
  const user = await getSessionUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="relative mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between gap-3 px-5 lg:px-8">
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg"
        >
          {/* The mark is drawn for a black plate, so it keeps one — shrunk to
              the wordmark's height it reads as a badge rather than a logo
              pasted onto paper. */}
          <Image
            src="/brand/gn-academy-logo-mark.png"
            alt=""
            width={345}
            height={258}
            className="h-10 w-auto rounded-md bg-black lg:h-9"
            priority
          />
          <span className="hidden translate-y-[0.12em] sm:inline-block">{site.name}</span>
        </Link>

        <SiteNav />

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          {/* Below 1120px the toggle lives in the hamburger menu. */}
          <div className="hidden min-[1120px]:block">
            <ThemeToggle />
          </div>
          {user ? (
            <Button asChild size="sm" className="h-10">
              <Link href="/dashboard">My dashboard</Link>
            </Button>
          ) : (
            <Button asChild size="sm" className="h-10">
              <Link href={nav.cta.href}>Enroll now</Link>
            </Button>
          )}
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
