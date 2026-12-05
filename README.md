# From Learn to Earn: landing page

Landing page and student application system for an education and career company. Students learn practical skills, prepare for the job market, and get introduced to partner companies for internships.

Built with **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS v4**, **React Hook Form + Zod**, and **Neon Postgres** through **Drizzle ORM**. Deploys on **Vercel**.

## Features

- Dark mode by default, plus a light mode. Visitors switch with the button in the header, and the choice is saved.
- Animated network background written from scratch. It has no dependencies, pauses when off-screen, respects "reduce motion", and follows the theme.
- 3-step application form with Egyptian phone validation, all 27 governorates, fields that change by status (student / graduate / other), and a draft saved across refreshes. It shows loading, success and error states.
- One validation schema shared by the browser and the server.
- `POST /api/applications` with server validation, a honeypot, a minimum fill time and rate limiting.
- An honest fallback: with no database connected, the form says "applications open soon". It never shows a fake success.
- `/admin`, protected by a password, lists applications and exports them to CSV.
- SEO: metadata, Open Graph image, sitemap, robots and JSON-LD.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values (optional for local UI work)
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run lint`, `npm run typecheck`, `npm test`.

## Deploy to Vercel (first time)

1. **Import the repo.** In Vercel, choose **Add New → Project** and import this GitHub repository. Keep the defaults; Vercel detects Next.js.
2. **Add the database.** In the project, open **Storage → Create Database → Neon** (or connect an existing Neon project). Vercel adds `DATABASE_URL` automatically.
3. **Create the table.** Do this once, from your computer:
   ```bash
   npx vercel env pull .env.local   # or paste DATABASE_URL into .env.local
   npm run db:migrate
   ```
   You can also run `drizzle/0000_init.sql` in the Neon SQL editor instead.
4. **Set the admin login.** Under **Settings → Environment Variables**, add `ADMIN_USERNAME` and `ADMIN_PASSWORD`. Without them, `/admin` stays disabled.
5. **Redeploy.** Every push to `main` deploys automatically, and every pull request gets a preview URL.

Optional: set `NEXT_PUBLIC_SITE_URL` to your custom domain once you have one.

## Where to change things

| What | File |
| --- | --- |
| Brand name, contact details, social links | `src/config/brand.ts` |
| Programs, FAQ, journey steps, comparison table | `src/content/site.ts` |
| Partner logos (section hides in production until 3 exist) | `src/content/site.ts` → `partners`, logos in `public/partners/` |
| Colours (both themes) | `src/app/globals.css` (top of file) |
| Form rules and error messages | `src/lib/validation/application.ts` |
| Where applications are stored | `src/lib/applications/store.ts` |
| Privacy policy (placeholder, must be reviewed) | `src/app/privacy/page.tsx` |

## Project structure

```
src/
  app/                      pages, API routes, SEO files
    api/applications/       POST endpoint for the form
    api/admin/…csv/         CSV export (password-protected)
    admin/                  applications list (password-protected)
  components/
    layout/                 Header, Footer, Logo, ThemeToggle
    sections/               Hero, HowItWorks, Programs, …, Apply
    application-form/       multi-step form and its fields
    network/NetworkCanvas   animated background
  content/  config/         editable copy and brand settings
  lib/                      validation, database, storage, rate limit
  proxy.ts                  Basic Auth for /admin
drizzle/                    SQL migrations
```

## Before launch

- [ ] Replace `[Brand]`, phone, email and address in `src/config/brand.ts`
- [ ] Replace the sample programs and FAQ placeholders in `src/content/site.ts`
- [ ] Have the privacy policy written or reviewed
- [ ] Add at least 3 confirmed partner logos (or leave the section hidden)
- [ ] Connect Neon, run the migration, set the admin password
