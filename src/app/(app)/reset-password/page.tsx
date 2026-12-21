import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/app/Form";
import { ResetForm } from "./ResetForm";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string; error?: string }> }) {
  const { token, error } = await searchParams;
  return (
    <AuthCard title="Choose a new password">
      {token && !error ? (
        <ResetForm token={token} />
      ) : (
        <p className="leading-relaxed text-ink/75">
          This link is invalid or has expired.{" "}
          <Link href="/forgot-password" className="font-semibold text-copper underline underline-offset-4">
            Request a new one
          </Link>
          .
        </p>
      )}
    </AuthCard>
  );
}
