import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import {
  listPublishedCertifications,
  type Certification,
} from "@/lib/db/certifications";
import {
  listEnrollmentsForUser,
  type EnrollmentStatus,
} from "@/lib/db/enrollments";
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
  const enrollments = await listEnrollmentsForUser(user.uid).catch(() => []);
  const statusByCert = new Map(
    enrollments.map((e) => [e.certification_id, e.status] as const),
  );
  const free = certifications?.filter((c) => c.is_free) ?? [];
  const paid = certifications?.filter((c) => !c.is_free) ?? [];

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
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
              The first certification cohort opens soon. Take the free test now
              and we&apos;ll point you at the right track.
            </p>
            <Button asChild className="mt-4">
              <Link href="/ai-test">Take the free test</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-10 flex flex-col gap-12">
            {free.length > 0 && (
              <section aria-labelledby="certs-free">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 id="certs-free" className="font-display text-xl">
                    Start free
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    {free.length} courses, certificate included
                  </span>
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {free.map((cert) => (
                    <li key={cert.id}>
                      <CertCard
                        cert={cert}
                        status={statusByCert.get(cert.id)}
                        tone="free"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {paid.length > 0 && (
              <section aria-labelledby="certs-paid">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 id="certs-paid" className="font-display text-xl">
                    Professional certificates
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    Pay once, keep the credential
                  </span>
                </div>
                <ul className="mt-5 grid gap-3 md:grid-cols-2">
                  {paid.map((cert) => (
                    <li key={cert.id}>
                      <CertCard
                        cert={cert}
                        status={statusByCert.get(cert.id)}
                        tone="paid"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

const STATUS_LABEL: Record<EnrollmentStatus, string> = {
  pending: "Awaiting payment",
  active: "In progress",
  completed: "Completed",
  rejected: "Payment not confirmed",
};

/**
 * One course. Free ones are compact tiles; paid ones are wider cards that
 * also show what you will be able to do, since that is what the price buys.
 */
function CertCard({
  cert,
  status,
  tone,
}: {
  cert: Certification;
  status?: EnrollmentStatus;
  tone: "free" | "paid";
}) {
  const price = cert.is_free
    ? "Free"
    : cert.price_php
      ? formatPhp(cert.price_php)
      : null;
  const skills = cert.skills.slice(0, 3);

  return (
    <Link
      href={`/certifications/${cert.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card/60 p-5 outline-none transition-[border-color,background-color,translate] duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-center justify-between gap-3 font-ui text-xs font-medium">
        <span className="text-muted-foreground">
          {LEVEL_LABEL[cert.level] ?? cert.level}
        </span>
        {status ? (
          <span
            className={
              status === "completed"
                ? "rounded-full bg-brand px-2.5 py-1 text-brand-foreground"
                : "rounded-full border border-primary/50 px-2.5 py-1 text-primary"
            }
          >
            {STATUS_LABEL[status]}
          </span>
        ) : (
          price && (
            <span
              className={
                cert.is_free
                  ? "rounded-full bg-brand px-2.5 py-1 text-brand-foreground"
                  : "rounded-full bg-muted px-2.5 py-1 tabular-nums"
              }
            >
              {price}
            </span>
          )
        )}
      </div>
      <h3 className="heading-plain mt-4 text-lg leading-snug group-hover:text-primary">
        {cert.title}
      </h3>
      {cert.subtitle && (
        <p className="mt-1 text-sm text-muted-foreground">{cert.subtitle}</p>
      )}
      {tone === "paid" && skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-full border border-border px-2.5 py-1 font-ui text-xs text-muted-foreground"
            >
              {skill}
            </li>
          ))}
        </ul>
      )}
      <span className="mt-auto flex items-center gap-1.5 pt-5 font-ui text-sm font-medium text-primary">
        {status === "active"
          ? "Continue"
          : status === "completed"
            ? "Review"
            : "View course"}
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          aria-hidden
        />
      </span>
    </Link>
  );
}
