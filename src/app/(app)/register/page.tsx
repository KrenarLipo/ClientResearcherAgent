import type { Metadata } from "next";
import { getSession, type SessionUser } from "@/lib/auth";
import { AuthCard } from "@/components/app/Form";
import { SignedInCard } from "@/components/app/SignedInCard";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = { title: "Create your account" };

export default async function Page() {
  const session = await getSession().catch(() => null);
  const user = session?.user as SessionUser | undefined;
  if (user?.emailVerified) return <SignedInCard user={user} />;
  return (
    <AuthCard
      title="Start your free month"
      intro="Create an account to try the Client Researcher Agent. Fields marked optional can be left empty."
    >
      <RegisterForm />
    </AuthCard>
  );
}
