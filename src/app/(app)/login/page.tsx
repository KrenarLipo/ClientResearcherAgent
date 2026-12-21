import type { Metadata } from "next";
import { getSession, type SessionUser } from "@/lib/auth";
import { AuthCard } from "@/components/app/Form";
import { SignedInCard } from "@/components/app/SignedInCard";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default async function Page({ searchParams }: { searchParams: Promise<{ loggedout?: string }> }) {
  const session = await getSession().catch(() => null);
  const user = session?.user as SessionUser | undefined;
  if (user?.emailVerified) return <SignedInCard user={user} />;
  const { loggedout } = await searchParams;
  return (
    <AuthCard title="Log in" intro={loggedout !== undefined ? "You've been logged out." : undefined}>
      <LoginForm />
    </AuthCard>
  );
}
