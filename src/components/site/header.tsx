import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/content/site";
import { getSessionUser } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileNav } from "@/components/site/mobile-nav";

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
          <span className="hidden translate-y-[0.12em] sm:inline-block">
            {site.name}
          </span>
        </Link>

        {/* Page links (Questions, Verification, Speaker booking) left the bar on
            purpose: the home page links to each of them, and the bar keeps
            one job, getting a visitor into an account. */}
        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          {/* Below 640px the toggle (and Log in) live in the hamburger menu. */}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          {user ? (
            <Button asChild size="sm" className="h-10">
              <Link href="/dashboard">My dashboard</Link>
            </Button>
          ) : (
            <>
              <Button
                asChild
                size="sm"
                variant="ghost"
                className="hidden h-10 sm:inline-flex"
              >
                <Link href={nav.login.href}>{nav.login.label}</Link>
              </Button>
              <Button asChild size="sm" className="h-10">
                <Link href={nav.cta.href}>{nav.cta.label}</Link>
              </Button>
            </>
          )}
          <MobileNav signedIn={Boolean(user)} />
        </div>
      </div>
    </header>
  );
}
