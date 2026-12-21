import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { getDb, schema } from "@/db";

export const metadata: Metadata = { title: "Potential clients" };

/** Everyone who showed interest without (yet) registering: early-access signups and contact messages. */
export default async function Page() {
  const rows = await getDb().select().from(schema.contactMessages).orderBy(desc(schema.contactMessages.createdAt));
  const registered = new Set(
    (await getDb().select({ email: schema.users.email }).from(schema.users)).map((u) => u.email.toLowerCase()),
  );

  return (
    <>
      <p className="eyebrow text-copper">Potential clients</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">Leads from the website</h1>
      <p className="mt-2 max-w-2xl text-ink/70">
        Early-access signups for the Client Researcher Agent and messages from the website. People who already registered are
        marked.
      </p>
      <div className="mt-6 overflow-x-auto border border-line">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-paper-deep text-xs uppercase tracking-wider text-ink/60">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Message</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="whitespace-nowrap px-4 py-3">{r.createdAt.toLocaleDateString("en-GB", { dateStyle: "medium" })}</td>
                <td className="px-4 py-3">
                  <div className="font-semibold">{r.name}</div>
                  <a href={`mailto:${r.email}`} className="text-ink/60 hover:text-copper">
                    {r.email}
                  </a>
                  {registered.has(r.email.toLowerCase()) && <div className="text-xs font-semibold text-copper">Registered</div>}
                </td>
                <td className="px-4 py-3">{r.company ?? "—"}</td>
                <td className="px-4 py-3">{r.topic === "tool" ? "Early access" : (r.topic ?? "Contact")}</td>
                <td className="max-w-md px-4 py-3 text-ink/75">{r.message}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-ink/50">
                  No signups yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
