# ClientResearcherAgent
This project is an AI agent who helps research customer online, according to business type, business social media, and makes ready some emails or contact messages to reach to them. This will have an AI helper and it will be part of the appamora business suite for getting customers

## aliceblade.com website

Next.js 16 + Tailwind CSS 4, deployed on Vercel.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build check
```

### Where to edit content
| What | File |
| --- | --- |
| Name, email, phone, socials, booking link | `src/content/site.ts` |
| Menu, buttons and page text (EN + SQ) | `src/content/ui.ts` |
| The 3 areas of work + their projects | `src/content/pillars.ts` (EN), `pillars.sq.ts` (SQ) |
| Services, prices, process steps | `src/content/services.ts`, `services.sq.ts` |
| FAQs (also sent to Google as FAQPage) | `src/content/faq.ts`, `faq.sq.ts` |
| Search titles and descriptions | `src/content/meta.ts`, `meta.sq.ts` (work pages: in the pillars files) |
| Client reviews | `src/content/reviews.ts` |

The site is in English (`/`) and Albanian (`/sq`). Pages live in `src/views/`; the route files in
`src/app/(en)` and `src/app/(sq)/sq` only pick the language. Change both language files when you edit content.
| Photos | `public/images/` |

Only real projects and real client reviews go in these files. The reviews section stays hidden while `reviews.ts` is empty.

## Database (Postgres on Neon + Drizzle ORM)

Schema: `src/db/schema.ts` · migrations: `drizzle/` · connection: `src/db/index.ts` (`getDb()`).

Tables: `tools`, `tool_runs`, `leads`, `outreach_drafts`, `videos`, `contact_messages`.
Users, login and payments come later (pending: pricing model and whether an account is required).

### First-time setup
1. Vercel → project → **Storage → Create → Neon** (connects and sets `DATABASE_URL`).
2. Locally: `pnpm dlx vercel link` then `pnpm dlx vercel env pull .env.local`
   (or copy `.env.example` to `.env.local` and paste the Neon connection string).
3. `pnpm db:migrate` — create the tables.
4. `pnpm db:seed` — add the Client Researcher tool.

### Day to day
| Command | What it does |
| --- | --- |
| `pnpm db:generate` | After editing `schema.ts`: write a new migration |
| `pnpm db:migrate` | Apply pending migrations |
| `pnpm db:studio` | Browse the data in the browser |
