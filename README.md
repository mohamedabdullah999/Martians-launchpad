# Martians — company site with its solutions (Launchpad first)

One website for **Martians**. Each Martians solution is a page of this site (`/solutions/<slug>`), so everything shares one identity and one domain. **Martians Launchpad** ("From Learn to Earn") lives at `/solutions/launchpad` with its application form. Everything on the site is edited from the admin dashboard at `/admin`.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Drizzle ORM** on **Neon Postgres**, deployed on **Vercel**. This is the prototype; the plan is to rebuild it in Laravel for Hostinger.

**Read [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) first.** It has the structure, database, performance design, security, and the step-by-step Laravel migration guide, and it is updated with every change.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: without DATABASE_URL the site shows default content
npm run dev                  # http://localhost:3000
```

With a local Postgres:

```bash
export DATABASE_URL=postgres://user:pass@localhost:5432/martians DATABASE_DRIVER=pg
npm run db:migrate           # creates tables and the starting content
```

Other scripts: `npm run build` (runs migrations first), `npm run lint`, `npm run typecheck`, `npm test`.

## Deploy (Vercel)

Push to `main`. The build runs `scripts/migrate.mjs`, which applies new files in `db/migrations/` and seeds starting content once.

Set in Vercel → Project → Settings → Environment Variables:

- `DATABASE_URL` (from the Neon integration)
- `ADMIN_USERNAME` and `ADMIN_PASSWORD` (the dashboard is off without them)
- Optional: `BLOB_READ_WRITE_TOKEN` (connect a Vercel Blob store) to upload images instead of pasting links
