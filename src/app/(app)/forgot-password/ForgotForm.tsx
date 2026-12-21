"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, inputClass } from "@/components/app/Form";

export function ForgotForm() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);

  if (sent) return <p className="leading-relaxed text-ink/75">If an account exists for that email, a reset link is on its way.</p>;

  return (
    <form
      className="grid gap-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setPending(true);
        const email = String(new FormData(e.currentTarget).get("email")).trim().toLowerCase();
        await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" });
        setPending(false);
        setSent(true);
      }}
    >
      <Field label="Email">
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Sending…" : "Send reset link"}
      </button>
    </form>
  );
}
