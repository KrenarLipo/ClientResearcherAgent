import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { requireUser } from "@/lib/auth";
import { ProfileForm } from "./ProfileForm";

export const metadata: Metadata = { title: "Profile" };

export default async function Page() {
  const session = await requireUser();
  // Read fresh from the database so the form shows what was just saved.
  const [user] = await getDb().select().from(schema.users).where(eq(schema.users.id, session.id));
  return (
    <>
      <p className="eyebrow text-copper">Profile</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Your details</h1>
      <p className="mt-3 max-w-2xl text-ink/70">We use these to set up your plan and to contact you. They&apos;re never shown publicly.</p>
      <div className="mt-8">
        <ProfileForm user={user} />
      </div>
    </>
  );
}
