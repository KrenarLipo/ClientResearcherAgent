import type { Metadata } from "next";
import { AuthCard } from "@/components/app/Form";
import { ForgotForm } from "./ForgotForm";

export const metadata: Metadata = { title: "Forgot password" };

export default function Page() {
  return (
    <AuthCard title="Forgot your password?" intro="Enter your email and we'll send you a link to choose a new one.">
      <ForgotForm />
    </AuthCard>
  );
}
