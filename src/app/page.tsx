import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { landing } from "@/content/landing";
import { cn } from "@/lib/utils";
import { SignUpCta } from "@/components/sign-up-cta";
import { HeroMedia } from "@/components/motion/hero-media";
import { splitSentences } from "@/lib/text/split-sentences";
import { getSessionUser } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { Reveal } from "@/components/motion/reveal";
import { ScrollProgress } from "@/components/motion/landing-motion";
import { ProofOfWorkGallery } from "@/components/advocacy/ProofOfWorkGallery";
import { FaqAccordion } from "@/components/landing/faq-accordion";

/** Keyword pill. */
const bubble =
  "gn-bubble w-fit rounded-full px-4 py-2 font-ui text-sm font-medium";
const bubbleBrand = "bg-brand text-brand-foreground";

/**
 * The public landing page.
 *
 * It sells; it does not shop. There is no course list, no price grid and no
 * "start learning" link, because the catalogue is behind the login — every
 * call to action here goes to sign-up or sign-in. Someone already signed in
 * is offered their dashboard instead, since sending them to a sales page for
 * something they have already bought into is just friction.
 */
/**
 * The headline is two sentences, set as two lines in different tones: the
 * setup is quiet and the claim is bright. Splitting at the full stop keeps the
 * copy in landing.ts a single editable string.
 */
const heroSentences = (() => {
  const [first, ...rest] = splitSentences(landing.hero.heading);
  return { first, rest: rest.join(" ") };
})();

export default async function HomePage() {
  const user = await getSessionUser();

  return (
    <div className="relative flex min-h-svh flex-col">
      <ScrollProgress />
      <SiteHeader />

      <main data-home className="flex-1">
        {/* Above the fold animates in CSS (rise-in) only, so the headline never
            waits for hydration. The photo carries no name or caption on
            purpose (see public/landing/CREDITS.md). */}
        <section className="gn-hero mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-8 lg:gap-16">
          <div className="gn-hero-copy min-w-0 sm:max-md:mx-auto sm:max-md:w-full sm:max-md:max-w-xl sm:max-md:text-center">
            <p
              className="rise-in mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-ui text-xs font-medium text-muted-foreground"
              style={{ animationDelay: "0.1s" }}
            >
              <span aria-hidden className="size-1.5 rounded-full bg-primary" />
              {landing.hero.badge}
            </p>
            <h1 className="font-display leading-[1.08]">
              <span className="gn-line text-foreground">
                <span style={{ animationDelay: "0.55s" }}>
                  {heroSentences.first}
                </span>
              </span>{" "}
              <span className="gn-line text-primary">
                <span style={{ animationDelay: "0.67s" }}>
                  {heroSentences.rest}
                </span>
              </span>
            </h1>

            <p
              className="gn-hero-sub rise-in mt-6 max-w-md text-base text-muted-foreground sm:max-md:mx-auto lg:text-lg"
              style={{ animationDelay: "0.24s" }}
            >
              {landing.hero.subheading}
            </p>

            <div
              className="gn-hero-actions rise-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:max-md:justify-center"
              style={{ animationDelay: "0.32s" }}
            >
              {user ? (
                <SignUpCta href="/dashboard/courses">
                  Continue my courses
                  <ArrowRight className="size-4" aria-hidden />
                </SignUpCta>
              ) : (
                <>
                  <SignUpCta href={landing.hero.primary.href}>
                    {landing.hero.primary.label}
                    <ArrowRight className="size-4" aria-hidden />
                  </SignUpCta>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-12 px-6"
                  >
                    <Link href={landing.hero.secondary.href}>
                      {landing.hero.secondary.label}
                    </Link>
                  </Button>
                </>
              )}
            </div>

            {!user && (
              <p
                className="rise-in mt-4 text-xs text-muted-foreground"
                style={{ animationDelay: "0.36s" }}
              >
                {landing.hero.note}
              </p>
            )}

            {/* The catalogue, counted: real figures, see content/landing.ts. */}
            <ul
              aria-label={landing.stats.heading}
              className="gn-hero-stats rise-in mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6 sm:grid-cols-4 sm:max-md:max-w-none md:grid-cols-2 xl:grid-cols-4"
              style={{ animationDelay: "0.4s" }}
            >
              {landing.stats.items.map((stat) => (
                <li key={stat.label}>
                  <span className="block font-ui text-xl font-semibold tabular-nums">
                    {stat.value}
                  </span>
                  <span className="block text-xs text-muted-foreground">
                    {stat.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="gn-hero-media rise-in mx-auto w-full max-w-xl"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-muted sm:aspect-[3/2] md:aspect-[4/5]">
              <HeroMedia className="absolute inset-0 size-full object-cover" />
            </div>
            <Link
              href="/verify"
              className="group relative mx-3 -mt-10 flex items-center gap-3 rounded-full border border-border bg-card p-2 pr-4 shadow-lg shadow-black/10 transition-colors hover:border-primary/60 sm:mx-6 md:mx-3 md:-mt-16 lg:-ml-8 lg:mr-6 lg:-mt-20"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-brand-foreground">
                <BadgeCheck className="size-6" aria-hidden />
              </span>
              <span className="min-w-0 flex-1 font-ui leading-snug">
                <span className="block text-xs text-muted-foreground">
                  {landing.hero.chat.ask}
                </span>
                <span className="block text-sm font-semibold text-foreground sm:text-base">
                  {landing.hero.chat.reply}
                </span>
              </span>
              <ArrowRight
                className="size-5 shrink-0 text-muted-foreground transition-[color,translate] duration-300 group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none"
                aria-hidden
              />
            </Link>
          </div>
        </section>

        {/* Who it's for. */}
        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl">
              {landing.audience.heading}
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {landing.audience.items.map((item, i) => (
              <li key={item.title}>
                <Reveal
                  delay={i * 0.06}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
                >
                  <span
                    className={cn(bubble, bubbleBrand, "px-3 py-1 text-xs")}
                  >
                    {item.title}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* The courses, numbered. Not links: the catalogue is behind the login. */}
        <section
          id="courses"
          className="scroll-mt-20 border-y border-border bg-card/60"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl">
                  {landing.tracks.heading}
                </h2>
                <p className="mt-3 max-w-md text-muted-foreground">
                  {landing.tracks.body}
                </p>
              </div>
              {!user && (
                <SignUpCta
                  href={landing.hero.primary.href}
                  size="md"
                  className="self-start sm:self-auto"
                >
                  {landing.hero.primary.label}
                  <ArrowRight className="size-4" aria-hidden />
                </SignUpCta>
              )}
            </Reveal>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {landing.tracks.items.map((item, i) => (
                <li
                  key={item.title}
                  className="group flex items-center gap-4 bg-background px-5 py-4 transition-colors hover:bg-card"
                >
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 font-ui font-medium">
                    {item.title}
                  </span>
                  {item.free && (
                    <span
                      className={cn(
                        bubble,
                        bubbleBrand,
                        "px-2.5 py-0.5 text-xs",
                      )}
                    >
                      Free
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The journey, start to finish. */}
        <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl">
              {landing.ladder.heading}
            </h2>
          </Reveal>
          <ol className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span
              aria-hidden
              className="absolute inset-x-6 top-5 hidden h-px bg-border lg:block"
            />
            {landing.ladder.steps.map((step, i) => (
              <li key={step.title} className="relative">
                <Reveal delay={i * 0.08}>
                  <span
                    className={cn(
                      "relative grid size-10 place-items-center rounded-full border font-mono text-sm tabular-nums",
                      i === 0
                        ? "border-transparent bg-brand text-brand-foreground"
                        : "border-border bg-background text-foreground",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <ProofOfWorkGallery />

        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <Reveal className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[1.3fr_1fr]">
            <div className="p-6 sm:p-10">
              <h2 className="font-display text-2xl sm:text-3xl">
                {landing.certificateReasons.heading}
              </h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                {landing.certificateReasons.body}
              </p>
              <ul className="gn-bubbles mt-6 flex flex-wrap gap-2.5">
                {landing.certificateReasons.items.map((item) => (
                  <li
                    key={item}
                    className={cn(bubble, "bg-muted text-foreground")}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col items-start justify-center bg-brand p-6 text-brand-foreground sm:p-10">
              <h2 className="font-display text-2xl">
                {landing.certificateReasons.test.heading}
              </h2>
              <p className="mt-3 text-sm">
                {landing.certificateReasons.test.body}
              </p>
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="mt-6 h-12 px-6"
              >
                <Link href={landing.certificateReasons.test.cta.href}>
                  {landing.certificateReasons.test.cta.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </div>
          </Reveal>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="flex flex-col items-start">
              <h2 className="font-display text-2xl sm:text-3xl">
                Questions, answered
              </h2>
              <p className="mt-3 max-w-sm text-muted-foreground">
                The things people ask before they sign up.
              </p>
              <Link
                href="/faq"
                className="group mt-6 inline-flex items-center gap-2 font-ui text-sm font-medium text-primary"
              >
                All questions
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </Reveal>
            <Reveal delay={0.08}>
              <FaqAccordion items={landing.faq.slice(0, 4)} />
            </Reveal>
          </div>
        </section>

        <section className="border-t border-border bg-card/60">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <Reveal>
              <h2 className="font-display text-2xl sm:text-3xl">
                {landing.explore.heading}
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {landing.explore.items.map((item, i) => (
                <li key={item.href}>
                  <Reveal delay={i * 0.05} className="h-full">
                    <Link
                      href={item.href}
                      className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-background p-5 transition-colors hover:border-primary/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-ui font-semibold group-hover:text-primary">
                          {item.label}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {item.body}
                        </span>
                      </span>
                      <ArrowRight
                        className="size-5 shrink-0 text-muted-foreground transition-[color,translate] group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none"
                        aria-hidden
                      />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 py-12 sm:grid-cols-2 sm:py-16">
            <Reveal className="flex flex-col items-start">
              <h2 className="font-display text-2xl sm:text-3xl">
                {landing.employers.heading}
              </h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                {landing.employers.body}
              </p>
              <Button asChild variant="outline" className="mt-6 h-12 px-6">
                <Link href={landing.employers.cta.href}>
                  {landing.employers.cta.label}
                </Link>
              </Button>
            </Reveal>

            <Reveal
              delay={0.1}
              className="flex flex-col items-start border-t border-border pt-10 sm:border-t-0 sm:pt-0"
            >
              <h2 className="font-display text-2xl sm:text-3xl">
                {landing.finalCta.heading}
              </h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                {landing.finalCta.body}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {user ? (
                  <Button asChild size="lg" className="h-12 px-6">
                    <Link href="/dashboard/courses">Continue my courses</Link>
                  </Button>
                ) : (
                  <>
                    <Button asChild size="lg" className="h-12 px-6">
                      <Link href={landing.finalCta.primary.href}>
                        {landing.finalCta.primary.label}
                      </Link>
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      variant="outline"
                      className="h-12 px-6"
                    >
                      <Link href={landing.finalCta.secondary.href}>
                        {landing.finalCta.secondary.label}
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
