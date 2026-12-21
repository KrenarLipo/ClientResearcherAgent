"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError, inputClass } from "@/components/app/Form";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (str(f, "password") !== str(f, "password2")) return setError("The two passwords don't match.");
    setPending(true);
    setError(null);
    const { error } = await authClient.signUp.email({
      name: str(f, "name"),
      email: str(f, "email").toLowerCase(),
      password: str(f, "password"),
      phone: str(f, "phone"),
      businessAddress: str(f, "businessAddress"),
      businessCode: str(f, "businessCode").toUpperCase(),
      businessName: str(f, "businessName") || undefined,
      gender: str(f, "gender") || undefined,
      personalAddress: str(f, "personalAddress") || undefined,
      callbackURL: "/dashboard",
    });
    setPending(false);
    if (error) return setError(error.message ?? "Something went wrong. Please try again.");
    router.push(`/check-email?email=${encodeURIComponent(str(f, "email"))}`);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <fieldset className="grid gap-5">
        <legend className="eyebrow mb-1 text-copper">Required</legend>
        <Field label="Full name">
          <input name="name" required maxLength={120} autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Email">
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
        </Field>
        <Field label="Phone number">
          <input name="phone" type="tel" required maxLength={40} autoComplete="tel" placeholder="+355 6X XXX XXXX" className={inputClass} />
        </Field>
        <Field label="Business code" hint="NIPT or registration number">
          <input name="businessCode" required minLength={4} maxLength={40} className={inputClass} />
        </Field>
        <Field label="Business address">
          <input name="businessAddress" required maxLength={300} autoComplete="street-address" className={inputClass} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Password" hint="at least 8 characters">
            <input name="password" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={inputClass} />
          </Field>
          <Field label="Repeat password">
            <input name="password2" type="password" required minLength={8} maxLength={128} autoComplete="new-password" className={inputClass} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="mt-2 grid gap-5 border-t border-line pt-6">
        <legend className="eyebrow mb-1 text-stone">Optional</legend>
        <Field label="Business name" hint="optional">
          <input name="businessName" maxLength={200} autoComplete="organization" className={inputClass} />
        </Field>
        <Field label="Gender" hint="optional">
          <select name="gender" defaultValue="" className={inputClass}>
            <option value="">Prefer not to say</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="Personal address" hint="optional">
          <input name="personalAddress" maxLength={300} className={inputClass} />
        </Field>
      </fieldset>

      <FormError message={error} />
      <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
        {pending ? "Creating your account…" : "Create account"}
      </button>
      <p className="text-sm text-ink/60">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-copper underline underline-offset-4">
          Log in
        </Link>
      </p>
    </form>
  );
}
