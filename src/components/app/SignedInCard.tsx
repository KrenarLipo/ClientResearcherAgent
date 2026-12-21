import Link from "next/link";
import { AuthCard } from "./Form";
import { SignOutButton } from "./SignOutButton";
import type { SessionUser } from "@/lib/auth";

/** Shown on log in / sign up when someone is already logged in, instead of silently redirecting. */
export function SignedInCard({ user }: { user: SessionUser }) {
  const home = user.role === "super_admin" ? "/admin" : "/dashboard";
  return (
    <AuthCard title="You're already logged in">
      <p className="leading-relaxed text-ink/75">
        Logged in as <strong>{user.email}</strong>. Continue to your account, or log out to use a different one.
      </p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Link href={home} className="btn-primary">
          {user.role === "super_admin" ? "Go to control room" : "Go to my dashboard"}
        </Link>
        <SignOutButton variant="sidebar" />
      </div>
    </AuthCard>
  );
}
