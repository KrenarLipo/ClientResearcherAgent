// Make an existing account super-admin:  pnpm admin:promote someone@example.com
// (The person registers normally first.)

import { config } from "dotenv";
config({ path: [".env.local", ".env"], quiet: true });

async function main() {
  const { eq } = await import("drizzle-orm");
  const { getDb, schema } = await import("./index");

  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) {
    console.error("Usage: pnpm admin:promote <email>");
    process.exit(1);
  }

  const updated = await getDb()
    .update(schema.users)
    .set({ role: "super_admin" })
    .where(eq(schema.users.email, email))
    .returning({ id: schema.users.id, name: schema.users.name });

  if (updated.length === 0) {
    console.error(`No account found for ${email}. Register on the site first.`);
    process.exit(1);
  }
  console.log(`${updated[0].name} (${email}) is now super-admin.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
