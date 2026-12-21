import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AuthCard } from "@/components/app/Form";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default async function Page() {
  if (await getSession().catch(() => null)) redirect("/dashboard");
  return (
    <AuthCard title="Log in">
      <LoginForm />
    </AuthCard>
  );
}
