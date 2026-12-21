"use client";

import { useActionState, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError, inputClass } from "@/components/app/Form";
import { emailMyResetLink, type FormState } from "../actions";

export function ChangePasswordForm() {
  const [state, setState] = useState<FormState>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const newPassword = String(f.get("newPassword"));
    if (newPassword !== String(f.get("newPassword2"))) return setState({ error: "The new passwords don't match." });
    setPending(true);
    const { error } = await authClient.changePassword({
      currentPassword: String(f.get("currentPassword")),
      newPassword,
      revokeOtherSessions: true,
    });
    setPending(false);
    if (error) {
      return setState({
        error: error.code === "INVALID_PASSWORD" ? "Your current password is wrong." : (error.message ?? "Couldn't change the password."),
      });
    }
    form.reset();
    setState({ ok: "Password changed. Other devices were logged out." });
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <Field label="Current password">
        <input name="currentPassword" type="password" required autoComplete="current-password" className={inputClass} />
      </Field>
      <Field label="New password" hint="at least 8 characters">
        <input name="newPassword" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={inputClass} />
      </Field>
      <Field label="Repeat new password">
        <input name="newPassword2" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={inputClass} />
      </Field>
      <FormError message={state?.error} />
      {state?.ok && (
        <p role="status" className="border-l-2 border-ink bg-paper-deep px-4 py-3 text-sm">
          {state.ok}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}

export function EmailResetLink() {
  const [state, action, pending] = useActionState<FormState>(emailMyResetLink, null);
  return (
    <form action={action} className="grid gap-4">
      <button type="submit" disabled={pending} className="btn-outline-dark justify-self-start disabled:opacity-60">
        {pending ? "Sending…" : "Email me a reset link"}
      </button>
      <FormError message={state?.error} />
      {state?.ok && <p className="text-sm text-ink/75">{state.ok}</p>}
    </form>
  );
}
