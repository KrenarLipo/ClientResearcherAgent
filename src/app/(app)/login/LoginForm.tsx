"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError, inputClass } from "@/components/app/Form";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [unverified, setUnverified] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")).trim().toLowerCase();
    setPending(true);
    setError(null);
    setUnverified(null);
    const { error } = await authClient.signIn.email({ email, password: String(f.get("password")) });
    setPending(false);
    if (error) {
      if (error.status === 403) {
        setUnverified(email);
        return setError("Please confirm your email first. We've just sent you a new confirmation link.");
      }
      return setError("Wrong email or password.");
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <Field label="Email">
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <Field label="Password">
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} />
      </Field>
      <FormError message={error} />
      {unverified && (
        <p className="text-sm text-ink/60">
          Sent to {unverified}. Check your spam folder if you don&apos;t see it, or{" "}
          <Link href={`/check-email?email=${encodeURIComponent(unverified)}`} className="underline underline-offset-4 hover:text-ink">
            send it again
          </Link>
          .
        </p>
      )}
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Logging in…" : "Log in"}
      </button>
      <div className="flex flex-wrap justify-between gap-3 text-sm text-ink/60">
        <Link href="/forgot-password" className="underline underline-offset-4 hover:text-ink">
          Forgot your password?
        </Link>
        <Link href="/register" className="font-semibold text-copper underline underline-offset-4">
          Create an account
        </Link>
      </div>
    </form>
  );
}
