import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, ExternalLink, Eye, EyeOff } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getSessionUser } from "@/lib/auth/session";
import { getProfileById } from "@/lib/db/profiles";
import { countActiveCredentials, listPortfolioForUser } from "@/lib/db/talent";
import { AVATAR_BUCKET } from "@/lib/storage";
import { AdminForm } from "@/components/admin/admin-form";
import {
  CheckboxField,
  ListField,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/admin/field";
import { ImageUpload } from "@/components/image-upload";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { saveProfileAction } from "./actions";
import { PortfolioEditor } from "./portfolio-editor";

export const metadata: Metadata = { title: "Your profile" };

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/dashboard/profile");

  const [profile, portfolio, credentialCount] = await Promise.all([
    getProfileById(user.uid).catch(() => null),
    listPortfolioForUser(user.uid).catch(() => []),
    countActiveCredentials(user.uid).catch(() => 0),
  ]);

  const nextPortfolioOrder =
    portfolio.reduce((max, item) => Math.max(max, item.sort_order), 0) + 1;

  // What makes a profile worth opening, checked against what is saved.
  const checklist = [
    {
      label: "Your name",
      done: Boolean(profile?.full_name),
      href: "#full_name",
    },
    {
      label: "A username",
      done: Boolean(profile?.username),
      href: "#username",
    },
    {
      label: "A headline",
      done: Boolean(profile?.headline),
      href: "#headline",
    },
    { label: "An About section", done: Boolean(profile?.bio), href: "#bio" },
    {
      label: "Three or more skills",
      done: (profile?.skills.length ?? 0) >= 3,
      href: "#skills",
    },
    {
      label: "A photo",
      done: Boolean(profile?.avatar_url),
      href: "#profile-photo",
    },
    {
      label: "A portfolio piece",
      done: portfolio.length > 0,
      href: "#portfolio",
    },
  ];
  const doneCount = checklist.filter((item) => item.done).length;
  const percent = Math.round((doneCount / checklist.length) * 100);
  const name = profile?.full_name || "Your name";
  const initials =
    name
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";
  const SITUATION: Record<string, string> = {
    student: "Student",
    jobseeker: "Looking for work",
    freelancer: "Freelancing",
    employed: "Employed",
  };
  const sectionLink =
    "shrink-0 rounded-full px-3.5 py-2 font-ui text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground";
  const card =
    "scroll-mt-24 rounded-2xl border border-border bg-card/60 p-5 sm:p-6";

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <h1 className="sr-only">Your profile</h1>

      {/* Cover and photo, the way employers will meet you. */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div
          aria-hidden
          className="h-28 bg-[radial-gradient(120%_140%_at_0%_0%,var(--color-brand)_0%,transparent_55%),linear-gradient(120deg,var(--color-muted),var(--color-card))] sm:h-36"
        />
        <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:gap-5 sm:px-6">
          <Avatar className="-mt-12 size-24 shrink-0 border-4 border-card sm:-mt-14 sm:size-28">
            {profile?.avatar_url && (
              <AvatarImage src={profile.avatar_url} alt="" />
            )}
            <AvatarFallback className="font-display text-2xl">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl font-semibold sm:text-2xl">
              {name}
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {profile?.headline ||
                "Add a headline so employers know what you do."}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {[
                profile?.location,
                profile?.situation ? SITUATION[profile.situation] : null,
              ]
                .filter(Boolean)
                .join(" · ")}
              {credentialCount > 0 &&
                ` · ${credentialCount} credential${credentialCount === 1 ? "" : "s"}`}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-ui text-xs font-medium">
              {profile?.is_public && credentialCount > 0 ? (
                <>
                  <Eye className="size-3.5" aria-hidden /> Public
                </>
              ) : (
                <>
                  <EyeOff className="size-3.5" aria-hidden /> Private
                </>
              )}
            </span>
            {profile?.is_public && profile.username && credentialCount > 0 && (
              <Link
                href={`/talent/${profile.username}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 font-ui text-xs font-medium text-primary-foreground"
              >
                View as employer
                <ExternalLink className="size-3.5" aria-hidden />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Completeness, from what is saved. */}
      {doneCount < checklist.length && (
        <section aria-labelledby="profile-strength" className={card}>
          <div className="flex items-center justify-between gap-4">
            <h2 id="profile-strength" className="font-ui font-semibold">
              Profile strength
            </h2>
            <span className="font-mono text-sm tabular-nums">{percent}%</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${percent}%` }}
            />
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {checklist.map((item) =>
              item.done ? (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground"
                >
                  <Check className="size-3.5 text-primary" aria-hidden />
                  {item.label}
                </li>
              ) : (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex rounded-full border border-dashed border-primary/60 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10"
                  >
                    + {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </section>
      )}

      <nav
        aria-label="Profile sections"
        className="sticky top-0 z-10 -mx-1 flex gap-1 overflow-x-auto bg-background/90 px-1 py-2 backdrop-blur"
      >
        <a href="#intro" className={sectionLink}>
          Intro
        </a>
        <a href="#about" className={sectionLink}>
          About
        </a>
        <a href="#skills-section" className={sectionLink}>
          Skills
        </a>
        <a href="#profile-photo" className={sectionLink}>
          Photo
        </a>
        <a href="#privacy" className={sectionLink}>
          Privacy
        </a>
        <a href="#portfolio" className={sectionLink}>
          Portfolio
        </a>
      </nav>

      {credentialCount === 0 ? (
        <Alert>
          <AlertDescription>
            Your profile stays private until you hold an active credential. Fill
            it in now and it goes live the day you pass.{" "}
            <Link
              href="/certifications"
              className="font-medium underline underline-offset-4"
            >
              Browse certifications
            </Link>
          </AlertDescription>
        </Alert>
      ) : (
        profile?.is_public &&
        profile.username && (
          <Alert>
            <AlertDescription>
              Live at{" "}
              <Link
                href={`/talent/${profile.username}`}
                className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
              >
                /talent/{profile.username}
                <ExternalLink className="size-3.5" aria-hidden />
              </Link>
            </AlertDescription>
          </Alert>
        )
      )}

      <section aria-label="Profile details">
        <div>
          <AdminForm action={saveProfileAction} submitLabel="Save profile">
            <fieldset id="intro" className={card}>
              <legend className="sr-only">Intro</legend>
              <h2 className="mb-4 font-ui font-semibold">Intro</h2>
              <div className="flex flex-col gap-4">
                <TextField
                  name="full_name"
                  label="Full name"
                  defaultValue={profile?.full_name}
                  hint="Shown on your profile and printed on your certificates."
                />

                <TextField
                  name="username"
                  label="Username"
                  defaultValue={profile?.username}
                  placeholder="juana-cruz"
                  hint="Your public address: /talent/your-username. Lowercase letters, numbers, and hyphens."
                />

                <TextField
                  name="headline"
                  label="Headline"
                  defaultValue={profile?.headline}
                  placeholder="AI-assisted VA for e-commerce founders"
                  hint="One line. What you do and who for, not a job title."
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    name="location"
                    label="Location"
                    defaultValue={profile?.location ?? "Philippines"}
                  />
                  <SelectField
                    name="situation"
                    label="Current situation"
                    defaultValue={profile?.situation ?? ""}
                    options={[
                      { value: "", label: "Prefer not to say" },
                      { value: "student", label: "Student" },
                      { value: "jobseeker", label: "Looking for work" },
                      { value: "freelancer", label: "Freelancing" },
                      { value: "employed", label: "Employed" },
                    ]}
                  />
                </div>
              </div>
            </fieldset>

            <fieldset id="about" className={card}>
              <legend className="sr-only">About</legend>
              <h2 className="mb-4 font-ui font-semibold">About</h2>
              <TextAreaField
                name="bio"
                label="About"
                rows={6}
                defaultValue={profile?.bio}
                hint="A few sentences. Concrete work beats adjectives."
              />
            </fieldset>

            <fieldset id="skills-section" className={card}>
              <legend className="sr-only">Skills</legend>
              <h2 className="mb-4 font-ui font-semibold">Skills</h2>
              <ListField
                name="skills"
                label="Skills"
                defaultValue={profile?.skills}
                rows={5}
                hint="One per line, up to 20. These become the employer directory's filters."
              />
            </fieldset>

            <fieldset id="profile-photo" className={card}>
              <legend className="sr-only">Photo</legend>
              <h2 className="mb-4 font-ui font-semibold">Photo</h2>
              <ImageUpload
                bucket={AVATAR_BUCKET}
                name="avatar_path"
                label="Photo"
                maxWidthOrHeight={512}
                defaultUrl={profile?.avatar_url}
                hint="Optional. Compressed on your phone before uploading, so it won't eat your data."
              />
            </fieldset>

            <fieldset id="privacy" className={card}>
              <legend className="sr-only">Privacy</legend>
              <h2 className="mb-4 font-ui font-semibold">Privacy</h2>
              <CheckboxField
                name="is_public"
                label="List me in the employer directory"
                defaultChecked={profile?.is_public}
                hint="Turning this off removes your profile and portfolio from public view immediately. Credentials stay verifiable by code either way."
              />
            </fieldset>
          </AdminForm>
        </div>
      </section>

      <section id="portfolio" className={card}>
        <h2 className="font-ui font-semibold">Portfolio</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Three or four real pieces beat a long list. A screenshot of work you
          actually did is worth more than a description of work you could do.
        </p>
        <div className="mt-4">
          <PortfolioEditor
            items={portfolio}
            nextSortOrder={nextPortfolioOrder}
          />
        </div>
      </section>
    </div>
  );
}
