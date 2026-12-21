"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

type Labels = { logIn: string; signUp: string; myAccount: string };

/**
 * Log in / Sign up in the website menu, or "My account" once logged in.
 * The marketing pages stay static; the login state is checked in the browser.
 */
export function AccountLinks({ t, variant, onNavigate }: { t: Labels; variant: "desktop" | "mobile"; onNavigate?: () => void }) {
  const { data, isPending } = authClient.useSession();
  const loggedIn = !!data?.user;

  if (variant === "desktop") {
    if (isPending) return <span className="w-24" aria-hidden="true" />;
    return loggedIn ? (
      <Link href="/dashboard" className="text-sm font-medium tracking-wide text-paper/70 transition-colors hover:text-paper">
        {t.myAccount}
      </Link>
    ) : (
      <>
        <Link
          href="/login"
          aria-label={t.logIn}
          title={t.logIn}
          className="text-sm font-medium tracking-wide text-paper/70 transition-colors hover:text-paper"
        >
          {/* Narrow desktops show an icon; the full label from xl up. */}
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 xl:hidden" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="10" cy="7" r="3.25" />
            <path d="M3.5 17c.9-3.2 3.4-5 6.5-5s5.6 1.8 6.5 5" strokeLinecap="round" />
          </svg>
          <span className="hidden xl:inline">{t.logIn}</span>
        </Link>
        <Link href="/register" className="btn-outline-light hidden px-4! py-2.5! xl:inline-flex">
          {t.signUp}
        </Link>
      </>
    );
  }

  return loggedIn ? (
    <Link href="/dashboard" onClick={onNavigate} className="btn-outline-light w-full">
      {t.myAccount}
    </Link>
  ) : (
    <div className="grid grid-cols-2 gap-3">
      <Link href="/login" onClick={onNavigate} className="btn-outline-light">
        {t.logIn}
      </Link>
      <Link href="/register" onClick={onNavigate} className="btn-outline-light">
        {t.signUp}
      </Link>
    </div>
  );
}
