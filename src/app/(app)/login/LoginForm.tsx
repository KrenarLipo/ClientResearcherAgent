"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError, inputClass } from "@/components/app/Form";
import { ResendButton } from "@/components/app/ResendButton";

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
        return setError("Your email isn't confirmed yet, so your dashboard is still locked. We've just sent you a new confirmation link.");
      }
      return setError("Wrong email or password.");
    }
    router.push("/dashboard"); // super-admins are sent on to /admin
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
        <div className="border border-line bg-paper-deep px-4 pb-4">
          <p className="pt-4 text-sm text-ink/70">
            Sent to <strong>{unverified}</strong>. Open the link in that email, then log in. Check your spam folder too.
          </p>
          <ResendButton email={unverified} />
        </div>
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
