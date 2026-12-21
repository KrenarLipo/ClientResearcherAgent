"use client";

import { useActionState } from "react";
import { Field, FormError, inputClass } from "@/components/app/Form";
import { updateProfile, type FormState } from "../actions";

type Profile = {
  name: string;
  email: string;
  phone: string | null;
  businessCode: string | null;
  businessAddress: string | null;
  businessName: string | null;
  gender: string | null;
  personalAddress: string | null;
};

export function ProfileForm({ user }: { user: Profile }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateProfile, null);
  return (
    <form action={action} className="grid gap-8">
      <fieldset className="grid gap-5 border border-line bg-paper p-6 sm:grid-cols-2 sm:p-8">
        <legend className="eyebrow px-2 text-stone">Contact</legend>
        <Field label="Full name">
          <input name="name" required maxLength={120} defaultValue={user.name} autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Email" hint="contact us to change it">
          <input value={user.email} readOnly disabled className={`${inputClass} cursor-not-allowed opacity-60`} />
        </Field>
        <Field label="Phone number">
          <input name="phone" type="tel" required maxLength={40} defaultValue={user.phone ?? ""} autoComplete="tel" className={inputClass} />
        </Field>
        <Field label="Gender" hint="optional">
          <select name="gender" defaultValue={user.gender ?? ""} className={inputClass}>
            <option value="">Prefer not to say</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field label="Personal address" hint="optional">
            <input name="personalAddress" maxLength={300} defaultValue={user.personalAddress ?? ""} className={inputClass} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="grid gap-5 border border-line bg-paper p-6 sm:grid-cols-2 sm:p-8">
        <legend className="eyebrow px-2 text-stone">Business</legend>
        <Field label="Business name" hint="optional">
          <input name="businessName" maxLength={200} defaultValue={user.businessName ?? ""} autoComplete="organization" className={inputClass} />
        </Field>
        <Field label="Business code" hint="NIPT or registration number">
          <input name="businessCode" required minLength={4} maxLength={40} defaultValue={user.businessCode ?? ""} className={inputClass} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Business address">
            <input
              name="businessAddress"
              required
              maxLength={300}
              defaultValue={user.businessAddress ?? ""}
              autoComplete="street-address"
              className={inputClass}
            />
          </Field>
        </div>
      </fieldset>

      <FormError message={state?.error} />
      {state?.ok && (
        <p role="status" className="border-l-2 border-ink bg-paper-deep px-4 py-3 text-sm">
          {state.ok}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
