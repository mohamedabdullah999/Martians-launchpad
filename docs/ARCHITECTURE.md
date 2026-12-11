# Martians site — architecture and Laravel migration guide

> **Keep this file up to date.** Every change to the front end, back end, database or deployment must be reflected here in the same commit. It is the hand-over document for rebuilding the site in PHP / Laravel on Hostinger.

Last updated: 2026-12-10

---

## 1. What this is

One website for **Martians**, the parent company. Every Martians product ("solution") is a **page of this site**, not a separate website, so everything lives on one domain.

| URL | What it is |
|---|---|
| `/` | Martians home: hero, about, services, solutions, partners, latest media, contact. Services and partners show only items marked **Show on home page** |
| `/services`, `/services/<slug>` | All services, and each service's own page (full details, image, contact box, other services) |
| `/partners`, `/partners/<slug>` | All partners, and each partner's own page (logo, details, website) |
| `/solutions` | All solutions |
| `/solutions/launchpad` | **Martians Launchpad** landing page (first solution, custom design, application form) |
| `/solutions/<slug>` | Any other solution created from the admin (generic page: hero, features, FAQ) |
| `/media` | Photos, videos and news posted by the owner |
| `/privacy` | Privacy policy (placeholder text) |
| `/admin/login` | Admin sign-in |
| `/admin` | Dashboard: overview, site settings, services, solutions (with their lists and applications), partners, media |
| `POST /api/applications` | Launchpad application form endpoint |
| `GET /api/admin/applications.csv?solution=<slug>` | CSV export of one solution's applications (admin only) |

**Everything visible is editable from the dashboard.** Lists (services, partners, solutions, programs, FAQ, media) have their own screens; every other block of both pages (hero, about, how it works, internships, why us, apply, menus, footer, inner page titles…) is a **page section** edited under Dashboard → Pages, each with a show/hide switch for the block and for every row inside it. Until the admin edits a section, its default text (in `src/lib/content/sections.ts`) is shown.

## 2. Current stack (prototype on Vercel, free tier)

- **Next.js 16.5** App Router, TypeScript, React 19, Tailwind CSS v4, `cacheComponents` on.
- **Postgres** on Neon (free, Frankfurt), accessed with **Drizzle ORM**. Neon HTTP driver on Vercel; `DATABASE_DRIVER=pg` switches to a pooled TCP connection (local Postgres or a normal server).
- **Vercel** hosting, functions pinned to `fra1` (next to the database).
- Forms: React Hook Form + Zod (shared schema client/server).
- Optional image uploads: **Vercel Blob** (turns on when `BLOB_READ_WRITE_TOKEN` exists; otherwise the admin pastes image links).
- No other services. No paid dependencies.

### Environment variables

| Name | Needed for | Notes |
|---|---|---|
| `DATABASE_URL` | Everything dynamic | Without it the public site renders defaults and the form says "applications open soon" |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Dashboard | If either is missing, `/admin` returns 404 |
| `SESSION_SECRET` | Optional | Signs the admin cookie. Defaults to a value derived from the admin credentials |
| `BLOB_READ_WRITE_TOKEN` | Optional | Enables image upload in the dashboard |
| `DATABASE_DRIVER` | Optional | `pg` = pooled TCP driver instead of Neon HTTP |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL for SEO; falls back to the Vercel production domain |

## 3. Folder structure

```
db/
  migrations/           Plain SQL, run in order once each (0000_…, 0001_…)
  seed/defaults.json    Starting content; also the fallback when there is no DB
scripts/migrate.mjs     Runs migrations + one-time seed; runs before every `next build`
docs/ARCHITECTURE.md    This file
src/
  app/
    page.tsx                          Martians home
    solutions/page.tsx                Solutions list
    solutions/launchpad/              Launchpad page + its OG image
    solutions/[slug]/page.tsx         Generic solution page
    media/page.tsx                    Media page
    admin/login/                      Login page + form
    admin/(panel)/                    Dashboard (layout = sidebar + session guard)
      page.tsx, settings/, services/, partners/, media/, solutions/, solutions/[slug]/, solutions/[slug]/applications/
    api/applications/route.ts         Form endpoint (validation, spam checks, rate limit)
    api/admin/applications.csv/       CSV export
  components/
    layout/      Header, Footer, Logo, ThemeToggle (shared by every page)
    martians/    Home sections, Shell (header+footer frame), PageHero, MediaCard, nav
    launchpad/   Launchpad sections (Hero, HowItWorks, Programs, Internships, WhyUs, Faq, Apply)
    admin/       Dashboard form controls and layout pieces
    application-form/  The 3-step application form
    network/     Animated network background (canvas, no library)
    brand/       Animated logos (MartiansMark, LaunchpadMark)
    ui/          Primitives, icons, acted-out card icons (CardIcons), robot illustration, skip link
  config/brand.ts         Martians + Launchpad names, slugs, descriptions
  content/launchpad.ts    Fixed Launchpad copy
  lib/
    db/schema.ts, db/client.ts       Drizzle schema + connection
    content/queries.ts               Cached public reads (see §5)
    content/types.ts                 Content types
    content/solution-kinds.ts        Which lists a solution page has and their fields
    content/sections.ts              Page sections: fields, lists, defaults (drives Dashboard → Pages)
    admin/actions.ts                 All dashboard writes (server actions)
    admin/queries.ts                 Dashboard reads (uncached)
    admin/guard.ts, auth/session.ts  Admin session
    admin/upload.ts                  Image upload
    applications/store.ts            Saving / listing applications
    validation/application.ts        Shared form schema
    rate-limit.ts                    In-memory limiter
  proxy.ts               Guards /admin and /api/admin
```

## 4. Database

All tables use UUID primary keys and `created_at` / `updated_at` timestamps (Laravel-friendly).

| Table | Purpose | Key columns |
|---|---|---|
| `settings` | Site-wide texts and contacts | `key` (PK, currently only `site`), `value` JSONB |
| `services` | What Martians does for companies | `slug` (unique, page address), `title`, `summary`, `details` (long text), `image_url`, `icon`, `sort`, `published` (has a page), `featured` (also on home page) |
| `partners` | Partner companies | `slug` (unique), `name`, `logo_url`, `website_url`, `description`, `details`, `sort`, `published`, `featured` |
| `solutions` | Products/solutions; each = a page | `slug` (unique), `name`, `tagline`, `summary`, `logo_url`, `status` (`live`/`soon`), `content` JSONB (reserved), `sort`, `published` |
| `solution_items` | Repeating lists inside a solution page | `solution_id` FK (cascade), `kind` (`program`, `faq`, `feature`), `data` JSONB, `sort`, `published` |
| `media_posts` | Media page | `kind` (`image`/`video`/`text`), `title`, `body`, `media_url`, `published_at`, `published` |
| `applications` | Form submissions | `solution_slug` (which solution's form), personal + education fields, `skills` JSONB, `consent_at`, `review_status` (`new`/`contacted`/`accepted`/`declined`) |
| `_migrations` | Applied migration files | `name`, `applied_at` |

Page sections are also stored in `settings`, one row per section: key `section:<section key>` (e.g. `section:launchpad.hero`), value = `{ visible, <fields>, <lists>: [{ visible, …}] }`. Missing values fall back to the defaults in `sections.ts`; deleting the row ("Reset to default text") restores them.

`settings.value` (`site`) keys: `companyName, tagline, heroEyebrow, heroTitle, heroHighlight, heroText, aboutTitle, aboutText, contactTitle, contactText, phone, whatsapp, email, address, facebook, instagram, linkedin, tiktok, youtube`.

`solution_items.data` shapes (see `solution-kinds.ts`):
- `program`: `{ code, name, level, description, skills: string[], duration }`
- `faq`: `{ q, a }`
- `feature`: `{ title, text }`

Indexes: sort columns, `solution_items(solution_id, kind, sort)`, `media_posts(published_at)`, `applications(created_at)`, `applications(email)`, `applications(solution_slug, created_at)`.

**Adding a migration:** create `db/migrations/000N_name.sql` (statements separated by `--> statement-breakpoint`, written to be safe if re-run), mirror the change in `src/lib/db/schema.ts`, deploy. The build applies it.

## 5. How performance and scale work

- **Public pages are static and cached.** Every public read (`lib/content/queries.ts`) uses `"use cache"` with a tag (`site`, `services`, `partners`, `solutions`, `solution:<slug>`, `media`). Visitors get prerendered HTML from the CDN; the database is not touched per visit.
- **Edits show immediately.** Each dashboard action calls `updateTag(<tag>)`, so the next request rebuilds only the affected data. A one-day `cacheLife` is only a safety net.
- **The form is the only per-visitor write.** `POST /api/applications`: 20 KB body cap → per-IP rate limit (5 per 10 min) → honeypot + minimum fill time (bots get a fake success, nothing stored) → Zod validation → one INSERT. Neon's HTTP driver has no connection pool to exhaust, so spikes do not break it.
- **Dashboard lists are paginated** (applications 50 per page) and indexed.
- Animations are CSS (scroll-driven) or a single canvas, all off with `prefers-reduced-motion`.

Known limits of the prototype: the rate limiter is per server instance (use Redis for a strict global limit); Neon free tier sleeps when idle (first request after a pause is slower); Vercel Blob free tier has storage limits.

## 6. Admin security

- `src/proxy.ts` blocks `/admin/*` and `/api/admin/*` without a valid session (pages redirect to login, APIs get 401) and returns 404 when no admin credentials are configured.
- Session = signed cookie (`HMAC-SHA256`, 12 h, `HttpOnly`, `Secure`, `SameSite=Lax`). Changing the admin password logs everyone out.
- Every server action re-checks the session (`requireAdmin`), validates input with Zod, and only accepts `http(s)` links.
- Login is rate-limited (8 attempts / 15 min per IP) and uses constant-time comparison.
- Admin pages send `noindex` and `no-store`.
- CSV export neutralises spreadsheet formulas.

## 7. Laravel migration plan (Hostinger, PHP)

Target: **Laravel 11/12 + Blade + Livewire (or Inertia/Vue) + MySQL or PostgreSQL**, admin with **Filament 3** (fastest way to a polished CRUD dashboard) or hand-built Blade.

### 7.1 Mapping

| Next.js piece | Laravel equivalent |
|---|---|
| `db/migrations/*.sql` | `database/migrations/*` (one per table, same columns; use `uuid('id')->primary()` or switch to auto-increment ids) |
| `db/seed/defaults.json` | `database/seeders/ContentSeeder.php` reading the same JSON |
| `schema.ts` tables | Eloquent models: `Setting`, `Service`, `Partner`, `Solution` (hasMany `SolutionItem`), `SolutionItem` (`$casts = ['data' => 'array']`), `MediaPost`, `Application` (`$casts = ['skills' => 'array']`) |
| `lib/content/queries.ts` (`use cache` + tags) | `Cache::tags([...])->rememberForever()` (Redis/Memcached) or `Cache::rememberForever('services', …)` + `Cache::forget()` in model `saved`/`deleted` observers |
| `lib/admin/actions.ts` | Filament Resources (or controllers + Form Requests) with the same validation rules |
| `content/sections.ts` + Dashboard → Pages | A `sections` config file (PHP array with the same fields/lists/defaults) + one Filament page that builds its form from it (Repeater for lists, Toggle for visibility), saved as JSON in `settings` |
| `proxy.ts` + `auth/session.ts` | `auth` middleware + a `users` table with an `is_admin` flag (Laravel session guard, bcrypt passwords) |
| `api/applications/route.ts` | `ApplicationController@store` + `StoreApplicationRequest`, `throttle:5,10` middleware, honeypot field + timestamp check |
| `rate-limit.ts` | `RateLimiter` / `throttle` middleware |
| `admin/upload.ts` (Vercel Blob) | `Storage::disk('public')->putFile('uploads', $file)` + `php artisan storage:link` |
| CSV route | Controller streaming `response()->streamDownload()` with `fputcsv` (keep the BOM and formula escaping) |
| Pages (`app/**/page.tsx`) | Blade views: `home`, `solutions.index`, `solutions.launchpad`, `solutions.show`, `media.index`, `privacy` |
| React components | Blade components (`<x-header>`, `<x-footer>`, `<x-solution-card>`…) |
| Application form (React Hook Form) | Livewire multi-step component, or keep a small Alpine.js script; same Zod rules → Laravel validation rules |
| Network background, theme toggle, card glow, scroll animations | Copy as-is: plain JS (`NetworkCanvas` logic) + the CSS in `globals.css` |
| Tailwind v4 tokens in `globals.css` | Same file via Vite (`laravel-vite-plugin` + `@tailwindcss/vite`) |
| `sitemap.ts`, `robots.ts`, OG image | `spatie/laravel-sitemap`, static `robots.txt`, static OG PNGs |

### 7.2 Routes to recreate

```
GET  /                         HomeController
GET  /services                 ServiceController@index
GET  /services/{slug}          ServiceController@show
GET  /partners                 PartnerController@index
GET  /partners/{slug}          PartnerController@show
GET  /solutions                SolutionController@index
GET  /solutions/launchpad      SolutionController@launchpad   (before the {slug} route)
GET  /solutions/{slug}         SolutionController@show        (404 unless live + published)
GET  /media                    MediaController@index
GET  /privacy                  view
POST /api/applications         ApplicationController@store    (throttle)
/admin/*                       Filament panel (auth + is_admin)
GET  /admin/solutions/{slug}/applications.csv   ApplicationExportController
```

### 7.3 Performance on shared hosting

- Turn on `php artisan config:cache route:cache view:cache` and OPcache.
- Cache every public query (above) and clear on save — same behaviour as now.
- Use the `database` or `redis` queue for any e-mail notifications so form submits stay fast.
- Serve `/build` assets with long cache headers; enable Hostinger's CDN / LiteSpeed cache for public pages, excluded for `/admin` and `POST`.
- Keep the indexes listed in §4.

### 7.4 Data move

Export from Neon with `pg_dump --data-only --inserts` (or the CSV export per table) and import. If moving to MySQL, JSONB columns become `json`, `timestamptz` becomes `timestamp` (store UTC), UUIDs stay `char(36)`.

## 8. Change log

| Date | Change |
|---|---|
| 2026-12-12 | **Card top bars that alternate.** New shared class `.card-bar` (globals.css): a 4px coloured bar on the card's top edge (6px on hover), blue by default and Mars Orange on every even card (`.card-bar:nth-child(even)` or `li:nth-child(even) > .card-bar`), so neighbouring cards never share a colour; in 3-column grids the card below also differs. Applied to every card: About (Build/Grow, now the program-card model with the tilting icon chip; `card-fx` line removed), Programs and Why us (their hand-made bars removed), Solutions, Partners, Media, Contact, Other services, Solution features. |
| 2026-12-12 | **Logo visible in light mode.** Light-theme heroes and footers are Deep Space blue (`bg-hero`), so the blue parts of both marks disappeared. The marks' blue and shade now read `--mark-blue` / `--mark-shade` (applied with `style`, since SVG presentation attributes can't use CSS variables); `[data-theme="light"] .bg-hero` sets them to Starlight white and a pale blue, giving the reversed logo. Orange, red and the ink visor never change; the white header and dark mode are unchanged. |
| 2026-12-12 | Why us cards (`launchpad/WhyUs.tsx`) now look like the program cards: same surface, border and coloured top bar (blue, orange on the last card; grows on hover), icon in a rounded chip that tilts on hover. The Access card is no longer filled purple and the orange top-line effect (`card-fx`) is off for these cards. They keep the float and the gradient hover. Branch `design/12-why-us-like-programs`. |
| 2026-12-12 | **Floating cards.** Every `.card-lift` card now floats in place like a hovering spaceship: slow bob up to 7px and a slight wobble (±0.4°), `@keyframes card-float`, 5.9–7.2s with different start offsets per card (nth-child, also through `li` wrappers) so cards never move in sync. Uses the separate `translate`/`rotate` properties (compositor-only, no clash with the scroll entrance on `transform`); cards with `.card-in` run both animations (`animation-timeline: view(), auto`). Hover now enlarges with `scale: 1.02` instead of lifting, keeping the gradient, orange border and glow. Off with reduced motion. Branch `design/11-floating-cards`. |
| 2026-12-12 | **Back to the earlier layout, keeping the new header.** Owner liked only the new announcement bar + navbar with mega menus, so every section and page went back to the design of `design/08-dark-space-final` (commit 8a9af64), with these kept or added: the new `Header.tsx` (announcement, sticky bar, mega menus; header no longer overlays the hero, so hero/page top padding is smaller), current fonts (big headings in Noto Serif regular via `SectionTitle` and the hero/page `h1`s, all other text Geist, Bricolage only in the wordmark), Nebula "Learn" word, `BuildIcon` and laptop icon instead of code brackets. **Services have no pictures or icons**: removed from the Services mega menu, the services list, the service page hero, the service page image and "Other services" cards (admin fields stay but are not shown). **Card hover** (`.card-lift` in globals.css): every card has a border; on hover a Deep Space → Orbit → Mars Orange gradient fades and slides in behind the content (`::after`, tokens `--card-hover-*` per theme), the border turns orange, the card rises 4px with a soft blue shadow; uses `translate` so it doesn't clash with the scroll entrance; contact cards and the Access card now have it too. `Feature.tsx` removed; Andela-only CSS (panel-art, label-chip, arrow-chip, menu-in) kept because the header menus use it. Saved as branch `design/10-classic-with-new-nav`. |
| 2026-12-11 | **Andela-style redesign (dark, starry).** Owner chose Andela.com's layout on our dark star background. Type: big headings in **Noto Serif** (`src/app/fonts/NotoSerif-Variable.woff2`, `font-serif`), everything else Geist (`font-display` now maps to Geist), Bricolage kept for the wordmark only (`font-brand`). **Header** (`src/components/layout/Header.tsx`): optional announcement strip (editable in Pages → Menu: show/hide, text, link), sticky bar, items with chevrons open full-width **mega menus** (`MenuItem.columns`: tag chip, title, line, art panel, arrow link, sub-links; one column = wide layout with links on the right), mobile menu with expandable groups, Escape/outside-click close. Menus are built from real data: Martians → Services (3 services) and Solutions (with Launchpad sub-links) in `martians/Shell.tsx`; Launchpad → Programs (3 programs, robot stages as pictures) in `solutions/launchpad/page.tsx`. **New pieces**: `Eyebrow` is now an uppercase label chip, `SectionHead` (centred chip + serif title + line), `ArrowLink`/`ChevronChip`, `CheckList` (orange checks), `components/ui/Feature.tsx` (`FeatureCard` split card, alternating sides; `ArtPanel` with hatched and pixel-dot corners, `.panel-art`). Heroes are centred with check points (new editable list `martians.hero.points`), buttons, and a large art panel holding the animated mark with a marquee of service / program names; the Martians hero shows the live solution and services as small real-content cards. Services and solutions are split feature cards; partners are a logo strip (marquee when more than 5); Internships is a split card with the readiness card as a window on the art panel. **No code symbols**: the `code` service icon is drawn as a laptop, `CodeIcon` replaced by `BuildIcon` (blocks), monospaced labels removed. Header no longer overlays the hero (`pt-[150px]` paddings removed). Every earlier design is saved as a GitHub branch `design/01…08`; this one is `design/09-andela-style`. |
| 2026-12-11 | Crafted card hover motion (`src/components/ui/CardIcons.tsx` + "Card icons" CSS): each icon acts out its meaning on hover (cap tips and tassel swings, briefcase opens, a signal runs through the network, code brackets open with a blinking cursor, rocket lifts off on the pixel flame) and a thin orange line draws across the card's top edge (`.card-fx`). Spring easing, hover-only, off with reduced motion. Applied to Why us and About cards. |
| 2026-12-11 | **Anti-template design pass.** Removed effects that read as generic AI design: cursor-following glow (`CardGlow` deleted), border light sweep and shine on cards, floating cards, animated table underline; card hover is now just an orange border. Fake dashboard cards in both heroes replaced by the large animated brand marks (section toggles renamed; `missionLabel/missionNext` and the Launchpad `path` list removed). Section labels are a pixel marker from the Launchpad logo + plain text (`Eyebrow`, `PixelMark`) instead of uppercase mono; hero pill badges became the same label. Services show as an editorial list (icon, name, line, arrow) instead of a card grid. |
| 2026-12-11 | The Access card effects (always-on border light + shine) now run on every Why us card and the About cards of the Martians home, each offset in time (`--fx-delay`) so they don't move in sync. |
| 2026-12-11 | Footer copyright year is a site setting (`copyrightYear`, default 2027; empty = current year). Removed the 01/02/03 step numbers from the Launchpad hero points, How it works and Internships (orange dots on the hero points instead). |
| 2026-12-11 | Why us animations (CSS only, off with reduced motion): light running around card borders (`.border-sweep`, always on for the Access card), shine crossing the Access card, icon strokes drawing on scroll (`.icon-draw`), network nodes lighting in turn, comparison rows sliding in, row hover highlight, animated underline on the Launchpad column. Why us intro text now comes from the dashboard. |
| 2026-12-11 | **Dashboard → Pages**: every block of the Martians home and Launchpad page (plus menus, header buttons, inner page titles, Launchpad footer) is editable, with show/hide for each block and each row; defaults until edited; per-section reset. Menu links to hidden sections disappear; hiding the application form closes applications and switches the header button to Contact. Site settings now holds only company, contact details and social links. |
| 2026-12-11 | Whole-page starry background on Martians and Launchpad: one fixed full-screen canvas (`SiteBackdrop`, `NetworkCanvas surface="page"`) behind fully transparent sections (`--section-alt: transparent`, owner wanted every section like the hero). Light theme draws soft blue stars (`--page-star-rgb`, `--page-star-alpha`). |
| 2026-12-11 | Deep feature cards (Access, Candidate Readiness, featured solution card) use the robot-chip tone, gradient `#20235A → #1B1E4A` (Deep Space 30% on Ink), in both themes (`--access-bg`, `--readiness-bg`). |
| 2026-12-11 | One orange everywhere: every orange is exactly `#FF5A1F` (the logo flame). Removed the purple/rose journey tones and blue→orange blends; journey line is blue then orange, progress bars and light-mode orange headings use `--accent`. |
| 2026-12-11 | Martians home hero title smaller (`clamp(36px, 4.2vw, 60px)`) so it sits on two bold lines on desktop. |
| 2026-12-05 | Launchpad landing page, application form, Neon DB, Basic Auth admin |
| 2026-12-08 | New identity colours (Deep Space #2A2FBF, Mars Orange #FF5A1F), robot journey steps, card animations |
| 2026-12-10 | Services and partners get their own pages (`/services/<slug>`, `/partners/<slug>`) and index pages. Migration `0002_detail_pages.sql` adds `slug`, `details`, `featured` (+ `image_url` for services). Admin: page address, full details, cover image, and a **Show on home page** toggle next to **Show on site**. Slugs auto-generate from the title (random for non-Latin titles). |
| 2026-12-10 | Twinkling star field added to every network background (`NetworkCanvas`). Martians pages now have the starry background behind the footer too (home: from the Contact section; other pages: from the footer) via `MartiansShell starsFrom`. |
| 2026-12-10 | Animated logos chosen by the owner: Martians = Mission Bot, Launchpad = Pixel Head M with a live pixel flame (`src/components/brand/BrandMarks.tsx`, CSS under "Brand marks" in `globals.css`); favicons `src/app/icon.svg` and `src/app/solutions/launchpad/icon.svg`. Laravel: copy the SVG markup into Blade components and the CSS as-is. |
| 2026-12-10 | **Restructure into the Martians parent site.** Launchpad moved to `/solutions/launchpad`. New tables (settings, services, partners, solutions, solution_items, media_posts), `applications.solution_slug`. Full admin dashboard with login replaces Basic Auth. Cached CMS reads with tag invalidation. SQL migrations run on build. Launchpad copy updated to the internship-inside-Martians model. |
