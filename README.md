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
| Name, email, phone, socials, menu | `src/content/site.ts` |
| The 3 areas of work + their projects | `src/content/pillars.ts` |
| Services, prices, process steps | `src/content/services.ts` |
| Client reviews | `src/content/reviews.ts` |
| Photos | `public/images/` |

Items marked `sample: true` show a "Sample" badge on the site. Replace them with real projects and reviews before launch.
