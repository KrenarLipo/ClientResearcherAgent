// Two-column account area: sidebar (who you are, navigation, log out) and the page.
// Super-admins get the control-room navigation; everyone else their own account.

import type { SessionUser } from "@/lib/auth";
import { AccountNav, type NavItem } from "./AccountNav";
import { SignOutButton } from "./SignOutButton";

const userNav: NavItem[] = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/profile", label: "Profile" },
  { href: "/dashboard/billing", label: "Plan & billing" },
  { href: "/dashboard/password", label: "Password" },
];

const adminNav: NavItem[] = [
  { href: "/admin", label: "Overview", group: "Control room" },
  { href: "/admin/users", label: "Users & plans", group: "Control room" },
  { href: "/admin/potential-clients", label: "Potential clients", group: "Control room" },
  { href: "/dashboard/profile", label: "My profile", group: "My account" },
  { href: "/dashboard/password", label: "Password", group: "My account" },
];

export function AccountShell({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const admin = user.role === "super_admin";
  return (
    <div className="container-x py-8 md:py-12">
      <div className="grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
        <aside className="min-w-0 lg:sticky lg:top-8 lg:self-start">
          <div className="border-b border-line pb-5">
            <p className={`eyebrow ${admin ? "text-copper" : "text-stone"}`}>{admin ? "Super-admin" : "My account"}</p>
            <p className="mt-2 truncate font-serif text-2xl leading-tight">{user.name}</p>
            <p className="mt-1 truncate text-sm text-ink/60">{user.email}</p>
          </div>
          <div className="mt-4">
            <AccountNav items={admin ? adminNav : userNav} />
          </div>
          <div className="mt-8 hidden lg:block">
            <SignOutButton variant="sidebar" />
          </div>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
