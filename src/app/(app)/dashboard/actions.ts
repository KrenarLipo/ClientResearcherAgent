"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb, schema } from "@/db";
import { getAuth, requireUser } from "@/lib/auth";

export type FormState = { ok?: string; error?: string } | null;

const str = (f: FormData, k: string, max: number) => String(f.get(k) ?? "").trim().slice(0, max);

export async function updateProfile(_prev: FormState, f: FormData): Promise<FormState> {
  const user = await requireUser();
  const data = {
    name: str(f, "name", 120),
    phone: str(f, "phone", 40),
    businessCode: str(f, "businessCode", 40),
    businessAddress: str(f, "businessAddress", 300),
    businessName: str(f, "businessName", 200) || null,
    gender: ["female", "male", "other"].includes(str(f, "gender", 10)) ? str(f, "gender", 10) : null,
    personalAddress: str(f, "personalAddress", 300) || null,
  };
  if (!data.name || !data.phone || !data.businessAddress || data.businessCode.length < 4) {
    return { error: "Name, phone, business code (at least 4 characters) and business address are required." };
  }
  await getDb()
    .update(schema.users)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(schema.users.id, user.id));
  revalidatePath("/", "layout");
  return { ok: "Profile saved." };
}

/** Emails the logged-in user a password reset link (for when they forgot the current one). */
export async function emailMyResetLink(): Promise<FormState> {
  const user = await requireUser();
  try {
    await getAuth().api.requestPasswordReset({ body: { email: user.email, redirectTo: "/reset-password" } });
    return { ok: `We sent a reset link to ${user.email}.` };
  } catch {
    return { error: "Couldn't send the email right now. Please try again in a few minutes." };
  }
}
