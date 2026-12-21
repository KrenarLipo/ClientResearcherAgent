"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { inputClass } from "@/components/app/Form";

export function ResendButton({ email: initial }: { email?: string }) {
  const [email, setEmail] = useState(initial ?? "");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function resend(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const { error } = await authClient.sendVerificationEmail({ email: email.trim().toLowerCase(), callbackURL: "/dashboard" });
    setState(error ? "error" : "sent");
  }

  return (
    <form onSubmit={resend} className="mt-8 grid gap-3 border-t border-ink/10 pt-6">
      <p className="text-sm text-ink/60">Didn&apos;t get it?</p>
      {!initial && (
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Your email"
          className={inputClass}
        />
      )}
      <button type="submit" disabled={state === "sending"} className="btn-outline-dark justify-self-start disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Resend confirmation email"}
      </button>
      {state === "sent" && <p className="text-sm text-ink/70">Sent. It can take a minute; check your spam folder too.</p>}
      {state === "error" && <p className="text-sm text-copper">Couldn&apos;t send it right now. Please try again in a few minutes.</p>}
    </form>
  );
}
