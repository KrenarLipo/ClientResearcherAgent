import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/app/Form";
import { ResendButton } from "@/components/app/ResendButton";

export const metadata: Metadata = { title: "Check your email" };

export default async function Page({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  return (
    <AuthCard title="Check your email">
      <p className="leading-relaxed text-ink/75">
        We sent a confirmation link{email ? <> to <strong>{email}</strong></> : null}. Open it to activate your account and
        your free month. The link is valid for 24 hours; check your spam folder if you don&apos;t see it.
      </p>
      <Link href="/login" className="link-arrow mt-8">
        Go to log in <span aria-hidden="true">→</span>
      </Link>
      <ResendButton email={email} />
    </AuthCard>
  );
}
