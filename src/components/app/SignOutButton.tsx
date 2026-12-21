"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

/**
 * Logs out and does a full page load, so no page from the logged-in session
 * stays cached in the browser.
 */
export function SignOutButton({ variant = "header" }: { variant?: "header" | "sidebar" }) {
  const [pending, setPending] = useState(false);
  const styles = {
    header: "inline-flex shrink-0 items-center whitespace-nowrap border border-paper/30 px-3 py-2 sm:px-4 text-sm font-semibold text-paper transition-colors hover:border-copper hover:bg-copper",
    sidebar:
      "flex w-full items-center justify-center gap-2 border border-ink/25 px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-copper hover:bg-copper hover:text-paper",
  };
  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        await authClient.signOut().catch(() => {});
        // A full page load on purpose: it drops every page the browser cached while logged in.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/login?loggedout=1");
      }}
      className={`${styles[variant]} disabled:opacity-60`}
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8 4H4v12h4M13 6l4 4-4 4M17 10H8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={variant === "header" ? "ml-2" : ""}>{pending ? "Logging out…" : "Log out"}</span>
    </button>
  );
}
