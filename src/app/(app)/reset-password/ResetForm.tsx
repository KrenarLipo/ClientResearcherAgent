"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError, inputClass } from "@/components/app/Form";

export function ResetForm({ token }: { token: string }) {
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  if (done)
    return (
      <p className="leading-relaxed text-ink/75">
        Your password has been changed.{" "}
        <Link href="/login" className="font-semibold text-copper underline underline-offset-4">
          Log in
        </Link>
      </p>
    );

  return (
    <form
      className="grid gap-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        if (f.get("password") !== f.get("password2")) return setError("The two passwords don't match.");
        setPending(true);
        const { error } = await authClient.resetPassword({ newPassword: String(f.get("password")), token });
        setPending(false);
        if (error) return setError("This link is invalid or has expired. Please request a new one.");
        setDone(true);
      }}
    >
      <Field label="New password" hint="at least 8 characters">
        <input name="password" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={inputClass} />
      </Field>
      <Field label="Repeat new password">
        <input name="password2" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={inputClass} />
      </Field>
      <FormError message={error} />
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Saving…" : "Save new password"}
      </button>
    </form>
  );
}
