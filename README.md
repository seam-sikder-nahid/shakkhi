# Shakkhi · সাক্ষী

**A verified, ethical, survivor-centered public archive and justice-tracking platform for sexual violence cases in Bangladesh (2000–present).**

Shakkhi (Bengali for “witness”) documents cases using **only verified public sources** — court records, police statements, official documents, and reputable reporting — to support justice, accountability, survivor dignity, and public awareness. It is built to protect survivors first: no private victim details, source-required publishing, and strong safety tooling for moderators.

> ⚠️ **This repository ships with FICTIONAL sample data only.** Never enter real victim information. Read the safety and ethics policy on the in-app **About** page before adding real data.

---

## Table of contents

1. [Tech stack](#tech-stack)
2. [Project structure](#project-structure)
3. [Quick start (demo mode — zero config)](#quick-start-demo-mode)
4. [Connecting a real database (Supabase)](#connecting-a-real-database-supabase)
5. [Deploy for FREE — step by step for newbies](#deploy-for-free)
6. [Securing the admin panel](#securing-the-admin-panel)
7. [Safety & ethics features](#safety--ethics-features)
8. [Data model](#data-model)
9. [Future improvements](#future-improvements)

---

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 14** (App Router) | SEO-friendly server rendering, file-based routing, API routes |
| Language | **TypeScript** | Type safety across UI + data layer |
| Styling | **Tailwind CSS** | Fast, consistent, accessible, mobile-first |
| Database | **Supabase (PostgreSQL)** | Free tier, hosted Postgres, Row Level Security |
| Charts | **Recharts** | Simple, responsive data viz |
| Map | Dependency-free SVG/grid preview | No paid map keys needed to start (swap for Leaflet/Mapbox later) |
| i18n | Lightweight context (English + Bengali) | Bilingual UI without heavy dependencies |

> The app runs in **demo mode** out of the box with fictional in-memory data, so you can explore everything with no database and no keys.

---

## Project structure

```
shakkhi/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              # Root layout: header, footer, language provider
│  │  ├─ page.tsx                # Home
│  │  ├─ globals.css
│  │  ├─ archive/page.tsx        # Case archive + advanced filters
│  │  ├─ cases/[caseCode]/page.tsx  # Case detail
│  │  ├─ statistics/page.tsx     # Stats dashboard (Recharts + map)
│  │  ├─ submit/page.tsx         # Public submission form
│  │  ├─ resources/page.tsx      # Help & legal resources
│  │  ├─ about/page.tsx          # Mission + all policies
│  │  ├─ admin/                  # Admin panel (preview UI)
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx             # Dashboard
│  │  │  ├─ cases/page.tsx       # Case management
│  │  │  ├─ submissions/page.tsx # Submission review
│  │  │  ├─ safety/page.tsx      # Safety review + redaction helper
│  │  │  └─ audit/page.tsx       # Audit log
│  │  └─ api/
│  │     ├─ submissions/route.ts        # POST intake (server-side safety check)
│  │     └─ correction-requests/route.ts # POST correction/takedown
│  ├─ components/             # UI components (cards, filters, charts, forms)
│  └─ lib/
│     ├─ types.ts             # Domain types & enums
│     ├─ constants.ts         # Divisions, labels (en/bn), sort options
│     ├─ data.ts              # Data layer: demo fallback OR Supabase live
│     ├─ safety.ts            # Private-info scanner, redaction, publish blockers
│     ├─ sampleData.ts        # Fictional cases (demo mode)
│     ├─ i18n.ts              # English/Bengali strings
│     └─ supabase/            # Browser + server clients
├─ supabase/
│  ├─ schema.sql              # Tables, enums, RLS, triggers
│  └─ seed.sql                # Fictional seed data
├─ .env.example
└─ package.json
```

---

## Quick start (demo mode)

**You only need [Node.js](https://nodejs.org) (version 18 or newer) installed.**

```bash
# 1. Open a terminal inside the project folder
cd shakkhi

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Now open **http://localhost:3000** in your browser. You’ll see the full site running on fictional sample data — no database required. The admin panel is at **http://localhost:3000/admin**.

---

## Connecting a real database (Supabase)

Demo mode is great for exploring. To store real (verified, public-source) cases, connect Supabase:

1. Create a free account at **https://supabase.com** and click **New project**.
2. Pick a name, a strong database password, and a region close to Bangladesh (e.g. Singapore). Wait ~2 minutes for it to provision.
3. In the Supabase dashboard, open **SQL Editor → New query**. Paste the contents of `supabase/schema.sql` and click **Run**.
4. (Optional) Open another query, paste `supabase/seed.sql`, and **Run** to load the fictional demo data.
5. Go to **Project Settings → API** and copy:
   - **Project URL**
   - **anon public** key
   - **service_role** key (secret — server only!)
6. In the project folder, copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

7. Restart `npm run dev`. The app automatically switches from demo mode to your live database.

> The data layer (`src/lib/data.ts`) checks for these env vars. If they’re missing, it falls back to fictional demo data — so the site never crashes for a newbie.

---

## Deploy for FREE

This is the full, beginner-friendly path to get Shakkhi online **without paying anything**. We’ll use **GitHub** (to store code), **Supabase** (free database), and **Vercel** (free hosting for Next.js).

### Step 1 — Put the code on GitHub

1. Create a free account at **https://github.com**.
2. Install **GitHub Desktop** (https://desktop.github.com) — the easiest no-command-line option.
3. In GitHub Desktop: **File → Add Local Repository →** choose the `shakkhi` folder → **Publish repository**.
   - Tip: keep it **Private** at first while you set things up.
   - The included `.gitignore` already prevents secrets (`.env.local`) and `node_modules` from being uploaded.

*(Command-line alternative:)*
```bash
git init && git add . && git commit -m "Initial commit"
# then create a repo on github.com and follow its "push existing repo" instructions
```

### Step 2 — Create the free database (Supabase)

Follow [Connecting a real database](#connecting-a-real-database-supabase) above. Keep your three keys handy for the next step. The Supabase free tier is enough to launch.

### Step 3 — Deploy on Vercel (free)

1. Create a free account at **https://vercel.com** and choose **“Continue with GitHub”**.
2. Click **Add New… → Project**, then **Import** your `shakkhi` repository.
3. Vercel auto-detects Next.js — you don’t need to change build settings.
4. Expand **Environment Variables** and add the same three values from your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Click **Deploy**. After ~1–2 minutes you get a live URL like `https://shakkhi.vercel.app`.

### Step 4 — Updating your site

Every time you push a change to GitHub (in GitHub Desktop: **Commit → Push**), Vercel automatically rebuilds and redeploys. That’s it.

### Step 5 (optional) — Custom domain

In Vercel: **Project → Settings → Domains**. You can add a free `.vercel.app` subdomain or connect a domain you own. Free domain options for testing include services like `js.org` (for open-source projects).

### Free-tier reality check

- **Vercel Hobby** and **Supabase Free** are free forever for small/non-commercial projects but have usage limits (bandwidth, database size, monthly active rows). For an activism project this is usually plenty to start.
- Supabase pauses a free project after a week of inactivity — just open the dashboard to wake it.

---

## Securing the admin panel

The `/admin` routes in this starter are a **UI preview wired to demo data**. Before storing real data, you MUST protect them:

1. **Add authentication** — Supabase Auth is the easiest fit. Require login for every `/admin/*` route (Next.js middleware is ideal).
2. **Add role checks** — only `admin`/`moderator` roles (see the `users` table) may access admin features.
3. **Never expose the service role key to the browser** — it is read only on the server (`src/lib/supabase/server.ts`, which is marked `server-only`).
4. **Tighten Row Level Security** — `schema.sql` lets the public read only *published* cases and public person rows, and lets anyone *insert* a submission/correction. Staff reads/writes should go through the server (service role) or authenticated policies keyed to `auth.uid()`.
5. **Log everything** — write to `audit_logs` on every create/edit/publish/redact action.

---

## Safety & ethics features

- **Source-required publishing** — a case cannot be published without at least one source link (enforced in the submit form, the API route, and recommended as a DB check).
- **Private-info scanner** (`src/lib/safety.ts`) — detects phone numbers, emails, national IDs, and address/school/family hints. For minors, identifying details are escalated to **block** severity.
- **Redaction helper** — one click replaces detected private info with `[redacted]`.
- **Verification checklist** — moderators must complete it before publishing.
- **Public/private field separation** — `persons.privacy_level` + `public_record_only`; RLS exposes only public rows of published cases.
- **Non-victim-blaming language** — the UI uses “Reported circumstances / case background,” never “reason.”
- **Anti-harassment policy** — shown on the home page, every case page, and the About page; accused are presumed innocent unless convicted.
- **Correction/takedown process** — available on every case page and recorded for moderator review.

---

## Data model

8 tables (full DDL in `supabase/schema.sql`): `cases`, `persons`, `legal_events`, `sources`, `submissions`, `correction_requests`, `users`, `audit_logs`. Enums cover category, victim age group/gender/identity status, accused status, verification level, publication status, source type, person role, privacy level, and legal event type.

---

## Future improvements

- Real interactive **Bangladesh choropleth map** (Leaflet/Mapbox + district GeoJSON) with per-district drilldown.
- Full **Supabase Auth + middleware** gating of `/admin`, plus 2FA for moderators.
- **Automatic source archiving** (save a snapshot to the Wayback Machine when a source is added).
- **Duplicate detection** to help moderators merge submissions.
- Complete **Bengali translation** of all body copy and case content (the i18n scaffold is ready).
- **Data export** (CSV/JSON) for researchers, with privacy-preserving aggregation.
- **Accessibility audit** (WCAG 2.1 AA) and automated tests.
- **Rate limiting / spam protection** on public submission and correction endpoints.
- **Email notifications** to submitters and on correction-request status changes.
- Optional **Prisma** layer if you prefer an ORM over the Supabase client.

---

*Built with care for survivors. Use this tool for accountability and awareness — never for harassment or vigilantism.*
