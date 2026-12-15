"use client";

import { useActionState } from "react";
import { joinEarlyAccess, type EarlyAccessState } from "@/app/actions/earlyAccess";
import type { LeadAgentContent } from "@/content/leadAgent";
import type { Locale } from "@/i18n";

const initial: EarlyAccessState = { status: "idle" };

const field =
  "mt-2 w-full border border-paper/25 bg-transparent px-4 py-3 text-paper placeholder:text-paper/40 focus:border-copper-light focus:outline-none";

export function EarlyAccessForm({ locale, t }: { locale: Locale; t: LeadAgentContent["form"] }) {
  const [state, action, pending] = useActionState(joinEarlyAccess, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="border-l-2 border-copper-light bg-paper/5 px-6 py-5 text-lg leading-relaxed">
        {t.success}
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-5">
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-paper/80">
          {t.name}
          <input name="name" required maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-medium text-paper/80">
          {t.email}
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
        </label>
      </div>
      <label className="text-sm font-medium text-paper/80">
        {t.company} <span className="font-normal text-paper/50">({t.company_hint})</span>
        <input name="company" maxLength={200} autoComplete="organization" className={field} />
      </label>
      <label className="text-sm font-medium text-paper/80">
        {t.target} <span className="font-normal text-paper/50">({t.target_hint})</span>
        <textarea name="target" rows={3} maxLength={1000} placeholder={t.target_placeholder} className={field} />
      </label>

      {(state.status === "invalid" || state.status === "error") && (
        <p role="alert" className="text-sm text-copper-light">
          {state.status === "invalid" ? t.invalid : t.error}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
          {pending ? t.sending : t.submit}
        </button>
        <p className="text-xs leading-relaxed text-paper/60">{t.privacy}</p>
      </div>
    </form>
  );
}
