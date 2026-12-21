import type { Metadata } from "next";
import Link from "next/link";
import { inter, serif } from "@/views/SiteShell";
import { Logo } from "@/components/Logo";
import { SignOutButton } from "@/components/app/SignOutButton";
import { getSession, type SessionUser } from "@/lib/auth";
import { site } from "@/content/site";
import "@/app/globals.css";

// Account area (register, login, dashboard, super-admin). English only for now,
// never indexed by search engines.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Account | Alice Blade", template: "%s | Alice Blade" },
  robots: { index: false, follow: false },
};

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession().catch(() => null);
  const user = session?.user as SessionUser | undefined;

  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-paper font-sans">
        <header className="bg-ink py-3 text-paper">
          <div className="container-x flex items-center justify-between gap-4">
            <Logo tone="light" href="/" label="home" />
            <nav aria-label="Account" className="flex items-center gap-5 text-sm">
              {user ? (
                <>
                  <Link href="/dashboard" className="text-paper/80 hover:text-paper">
                    Dashboard
                  </Link>
                  <Link href="/dashboard/billing" className="text-paper/80 hover:text-paper">
                    Plan &amp; billing
                  </Link>
                  {user.role === "super_admin" && (
                    <Link href="/admin" className="font-semibold text-copper-light hover:text-paper">
                      Super-admin
                    </Link>
                  )}
                  <SignOutButton />
                </>
              ) : (
                <>
                  <Link href="/login" className="text-paper/80 hover:text-paper">
                    Log in
                  </Link>
                  <Link href="/register" className="btn-primary px-4! py-2!">
                    Start free
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
