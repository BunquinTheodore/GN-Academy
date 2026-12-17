"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  authErrorMessage,
  signInWithGoogle,
  signUpWithEmail,
} from "@/lib/auth/client";
import { signUpSchema, safeNextPath, type SignUpInput } from "@/lib/auth/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { GoogleMark } from "@/components/google-mark";
import { PasswordInput } from "../password-input";
import { SignupHero } from "./signup-hero";

export function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const [serverError, setServerError] = useState<string | null>(null);
  const [googlePending, setGooglePending] = useState(false);

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      marketingConsent: false,
    },
  });

  async function onSubmit(values: SignUpInput) {
    setServerError(null);
    try {
      await signUpWithEmail(values);
      router.push(nextPath);
      router.refresh();
    } catch (e) {
      setServerError(authErrorMessage(e));
    }
  }

  async function onGoogle() {
    setServerError(null);
    setGooglePending(true);
    try {
      await signInWithGoogle();
      router.push(nextPath);
      router.refresh();
    } catch (e) {
      setServerError(authErrorMessage(e));
    } finally {
      setGooglePending(false);
    }
  }

  const pending = form.formState.isSubmitting || googlePending;

  return (
    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-sm md:grid md:grid-cols-2">
      <SignupHero />

      <div className="p-5 sm:px-8 sm:py-6">
        <h1 className="font-display text-2xl">Create your account</h1>

        <div className="mt-4 flex flex-col gap-3">
          {serverError && (
            <Alert variant="destructive">
              <AlertDescription>{serverError}</AlertDescription>
            </Alert>
          )}

          <Button
            type="button"
            variant="outline"
            className="h-11 w-full rounded-full"
            onClick={onGoogle}
            disabled={pending}
            aria-busy={googlePending}
          >
            <GoogleMark className="size-4" />
            {googlePending ? "Waiting for Google…" : "Continue with Google"}
          </Button>

          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">or</span>
            <Separator className="flex-1" />
          </div>

          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-3"
            noValidate
          >
            <div className="flex flex-col gap-1">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                className="h-11 scroll-my-24"
                autoComplete="name"
                placeholder="Juan dela Cruz"
                {...form.register("fullName")}
                aria-invalid={!!form.formState.errors.fullName}
              />
              {form.formState.errors.fullName && (
                <p className="text-sm text-destructive" role="alert">
                  {form.formState.errors.fullName.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                className="h-11 scroll-my-24"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                {...form.register("email")}
                aria-invalid={!!form.formState.errors.email}
              />
              {form.formState.errors.email && (
                <p className="text-sm text-destructive" role="alert">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <Label htmlFor="password">Password</Label>
              <PasswordInput
                id="password"
                className="h-11 scroll-my-24"
                autoComplete="new-password"
                {...form.register("password")}
                aria-invalid={!!form.formState.errors.password}
              />
              {form.formState.errors.password && (
                <p className="text-sm text-destructive" role="alert">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            {/* §14: marketing consent is separate from account creation, never bundled. */}
            <Controller
              control={form.control}
              name="marketingConsent"
              render={({ field }) => (
                <label
                  htmlFor="marketingConsent"
                  className="flex min-h-11 items-center gap-3 text-sm text-muted-foreground"
                >
                  <Checkbox
                    id="marketingConsent"
                    checked={field.value}
                    onCheckedChange={(v) => field.onChange(v === true)}
                    
                  />
                  <span>
                    Email me course updates and career tips (optional)
                  </span>
                </label>
              )}
            />

            <Button
              type="submit"
              className="h-11 w-full rounded-full"
              disabled={pending}
              aria-busy={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting
                ? "Creating your account…"
                : "Sign up"}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              By creating an account you agree to the{" "}
              <Link href="/terms" className="underline underline-offset-4">
                terms of service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                privacy policy
              </Link>
              .
            </p>
          </form>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href={`/login?next=${encodeURIComponent(nextPath)}`}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
