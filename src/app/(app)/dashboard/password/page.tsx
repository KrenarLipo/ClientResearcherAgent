import type { Metadata } from "next";
import { requireUser } from "@/lib/auth";
import { ChangePasswordForm, EmailResetLink } from "./PasswordForms";

export const metadata: Metadata = { title: "Password" };

export default async function Page() {
  await requireUser();
  return (
    <>
      <p className="eyebrow text-copper">Password</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Keep your account safe</h1>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <section className="border border-line bg-paper p-6 sm:p-8">
          <h2 className="font-serif text-2xl">Change password</h2>
          <div className="mt-5">
            <ChangePasswordForm />
          </div>
        </section>
        <section className="border border-line bg-paper-deep p-6 sm:p-8">
          <h2 className="font-serif text-2xl">Forgot your current password?</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            We&apos;ll email you a link to set a new one. The link works for one hour.
          </p>
          <div className="mt-5">
            <EmailResetLink />
          </div>
        </section>
      </div>
    </>
  );
}
