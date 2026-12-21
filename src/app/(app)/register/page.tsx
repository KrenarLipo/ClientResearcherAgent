import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AuthCard } from "@/components/app/Form";
import { RegisterForm } from "./RegisterForm";

export const metadata: Metadata = { title: "Create your account" };

export default async function Page() {
  if (await getSession().catch(() => null)) redirect("/dashboard");
  return (
    <AuthCard
      title="Start your free month"
      intro="Create an account to try the Client Researcher Agent. Fields marked optional can be left empty."
    >
      <RegisterForm />
    </AuthCard>
  );
}
