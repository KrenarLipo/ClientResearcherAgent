// Inserts the starting data. Safe to run more than once.
//   pnpm db:seed

import { config } from "dotenv";

config({ path: [".env.local", ".env"], quiet: true });

async function main() {
  const { getDb, schema } = await import("./index");
  const db = getDb();

  await db
    .insert(schema.tools)
    .values({
      slug: "client-researcher",
      name: "Client Researcher Agent",
      tagline: "Find your next customers and get the first message ready.",
      description:
        "Finds potential customers by business type, studies their website and social media, and prepares personalised emails and contact messages ready to send.",
      status: "coming_soon",
      sortOrder: 1,
    })
    .onConflictDoNothing({ target: schema.tools.slug });

  console.log("Seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
