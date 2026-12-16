import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { listPublishedCertifications } from "@/lib/db/certifications";
import { formatPhp } from "@/lib/format";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Professional AI certifications for Filipino virtual assistants, freelancers, and jobseekers. Every credential is publicly verifiable.",
};

// Was ISR-cached and public. The catalogue is now behind the login, so it is
// rendered per request for a known learner instead.
export const dynamic = "force-dynamic";

const LEVEL_LABEL: Record<string, string> = {
  foundation: "Foundation",
  professional: "Professional",
  advanced: "Advanced",
};

export default async function CertificationsPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/certifications");

  let certifications = null;
  try {
    certifications = await listPublishedCertifications();
  } catch {
    // error state below
  }

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">
            Certifications
          </h1>
          <p className="mt-3 text-muted-foreground">
            Pass the exam, get a credential anyone can verify.
          </p>
        </div>

        {certifications === null ? (
          <div className="mt-10 rounded-lg border border-destructive/40 p-6">
            <p className="text-sm">
              The catalogue couldn&apos;t load. Refresh the page to try again.
            </p>
          </div>
        ) : certifications.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-border p-8">
            <p className="text-muted-foreground">
              The first certification cohort opens soon. Take the free test
              now and we&apos;ll point you at the right track.
            </p>
            <Button asChild className="mt-4">
              <Link href="/ai-test">Take the free test</Link>
            </Button>
          </div>
        ) : (
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {certifications.map((cert) => {
              const price = cert.is_free
                ? "Free"
                : cert.price_php
                  ? formatPhp(cert.price_php)
                  : null;
              return (
                <li key={cert.id}>
                  <Link
                    href={`/certifications/${cert.slug}`}
                    className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 rounded-lg px-2 py-5 outline-none transition-colors hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-4 md:grid-cols-[1fr_auto_auto]"
                  >
                    <div className="min-w-0">
                      <h2 className="heading-plain text-lg group-hover:text-primary">
                        {cert.title}
                      </h2>
                      {cert.subtitle && (
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {cert.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="col-span-2 row-start-2 flex flex-wrap gap-2 font-ui text-xs font-medium md:col-span-1 md:row-start-auto">
                      <span className="rounded-2xl rounded-bl-sm border border-border bg-card px-3 py-1.5">
                        {LEVEL_LABEL[cert.level] ?? cert.level}
                      </span>
                      {price && (
                        <span
                          className={
                            cert.is_free
                              ? "rounded-2xl rounded-bl-sm bg-brand px-3 py-1.5 text-brand-foreground"
                              : "rounded-2xl rounded-bl-sm bg-muted px-3 py-1.5 tabular-nums"
                          }
                        >
                          {price}
                        </span>
                      )}
                    </div>
                    <ArrowRight
                      className="col-start-2 row-start-1 size-5 text-primary transition-transform group-hover:translate-x-0.5 md:col-start-3"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
