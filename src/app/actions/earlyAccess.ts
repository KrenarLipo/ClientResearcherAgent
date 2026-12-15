"use server";

import { getDb, schema } from "@/db";

export type EarlyAccessState = { status: "idle" | "success" | "invalid" | "error" };

const clean = (value: FormDataEntryValue | null, max: number) => String(value ?? "").trim().slice(0, max);

/**
 * Early-access signup for the Client Researcher Agent.
 * Saved as a contact message with topic "tool", so it shows up with the other
 * enquiries. Public form: no login, so validate everything and keep it small.
 */
export async function joinEarlyAccess(_prev: EarlyAccessState, formData: FormData): Promise<EarlyAccessState> {
  // Hidden field that people never see; bots that fill every field get a silent "success".
  if (clean(formData.get("website"), 200)) return { status: "success" };

  const name = clean(formData.get("name"), 120);
  const email = clean(formData.get("email"), 200).toLowerCase();
  const company = clean(formData.get("company"), 200);
  const target = clean(formData.get("target"), 1000);
  const locale = formData.get("locale") === "sq" ? "sq" : "en";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: "invalid" };

  try {
    await getDb()
      .insert(schema.contactMessages)
      .values({
        name,
        email,
        company: company || null,
        topic: "tool",
        message: `[Early access: Client Researcher Agent · ${locale}] ${target || "(no target customer given)"}`,
      });
    return { status: "success" };
  } catch (err) {
    console.error("Early access signup failed", err);
    return { status: "error" };
  }
}
