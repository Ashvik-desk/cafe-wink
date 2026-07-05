# Café Wink — Official Website

> A story in every bite. Handcrafted coffee, hand-rolled pasta and slow evenings beneath emerald awnings in Anand Vihar, New Delhi.

Production-ready website for Café Wink: a pixel-perfect implementation of the supplied design with a fully functional reservation system, contact inbox, newsletter, transactional emails and a secure admin dashboard.

## Stack

| Layer      | Technology                                           |
| ---------- | ---------------------------------------------------- |
| Framework  | Next.js 15 (App Router, Server Components, React 19) |
| Language   | TypeScript (strict)                                  |
| Styling    | Tailwind CSS 4                                       |
| Animation  | Framer Motion                                        |
| Forms      | React Hook Form + Zod (client + server validation)   |
| Database   | PostgreSQL via Prisma ORM                            |
| Email      | Resend (HTML transactional emails)                   |
| Auth       | bcrypt password hashing + signed JWT session cookies |
| Deployment | Vercel + Neon/Supabase Postgres                      |

## Features

**Public site** — Home, Menu (9 categories, 70+ dishes), Gallery (filter + lightbox), About, Reservations, Contact. Scroll-reveal animations, testimonial carousel, FAQ accordion, animated counters, page loader, scroll progress, cursor glow, floating reserve button, custom 404/error/loading states, full SEO (Metadata API, Open Graph, Twitter Cards, sitemap, robots, Restaurant JSON-LD, favicon + apple icons, manifest).

**Reservations** — calendar with past-date blocking, time slots, party size, indoor/outdoor seating, occasion, special requests. Server-side Zod validation (no past dates/times, guest limits), unique reservation ID (`CW-XXXXXX`), PostgreSQL persistence, confirmation email to the guest and notification email to the café, professional on-page confirmation.

**Contact** — validated form persisted to the database; notification email to the café (with reply-to) and confirmation email to the customer, timestamped in IST.

**Newsletter** — subscriptions stored with duplicate protection and CSV export.

**Admin** (`/admin`) — secure login (bcrypt + HTTP-only session cookie, middleware-protected routes, role field), dashboard statistics, reservations manager (search, status filter, accept / reject / cancel / complete with automatic status emails, CSV export), messages inbox (read/unread, delete, search), newsletter subscribers (list + CSV export).

**Security** — Zod validation on every entry point, Prisma parameterised queries (SQLi-safe), React output encoding + HTML-escaped emails (XSS-safe), Next.js Server Action origin checks + SameSite cookies (CSRF), per-IP rate limiting on all public forms and login, security headers (HSTS, X-Frame-Options, nosniff, referrer & permissions policies), secrets via environment variables.

## Getting started

### 1. Prerequisites

- Node.js 20+
- A PostgreSQL database (local, [Neon](https://neon.tech) or [Supabase](https://supabase.com))

### 2. Install

```bash
git clone <this-repo>
cd cafe-wink
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Fill in `.env` (see comments in the file):

- `DATABASE_URL` — Postgres connection string
- `SESSION_SECRET` — `openssl rand -base64 48`
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` (12+ chars) / `ADMIN_NAME` — the seeded admin account
- `RESEND_API_KEY`, `EMAIL_FROM`, `CAFE_INBOX` — transactional email
- `NEXT_PUBLIC_SITE_URL` — public origin for SEO

### 4. Database setup

```bash
npm run db:migrate      # apply migrations (prisma migrate deploy)
npm run db:seed         # create/refresh the admin user
```

For local development against a fresh database you can also use
`npm run db:migrate:dev`.

### 5. Run

```bash
npm run dev             # development
npm run build && npm start   # production
```

Visit `http://localhost:3000` — admin lives at `http://localhost:3000/admin`.

## Scripts

| Command                  | Purpose                                |
| ------------------------ | -------------------------------------- |
| `npm run dev`            | Start the dev server                   |
| `npm run build`          | Production build (type-checked)        |
| `npm start`              | Serve the production build             |
| `npm run lint`           | ESLint                                 |
| `npm run format`         | Prettier write                         |
| `npm run db:migrate`     | Apply migrations (deploy)              |
| `npm run db:migrate:dev` | Create/apply migrations in development |
| `npm run db:seed`        | Seed the admin user                    |
| `npm run db:studio`      | Prisma Studio                          |

## Deployment (Vercel + Neon)

1. Create a Postgres database on Neon (or Supabase) and copy the connection string.
2. Push this repository to GitHub and import it into [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` in Vercel → Project → Settings → Environment Variables.
4. Vercel runs `npm run build` (which runs `prisma generate` via postinstall). Apply migrations once from your machine:
   ```bash
   DATABASE_URL="<production-url>" npx prisma migrate deploy
   DATABASE_URL="<production-url>" ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run db:seed
   ```
5. On [Resend](https://resend.com), verify the sending domain and set `EMAIL_FROM` (e.g. `Café Wink <reservations@cafewink.in>`) and `CAFE_INBOX`.
6. Point the domain at Vercel, set `NEXT_PUBLIC_SITE_URL` to the live origin, and submit `https://<domain>/sitemap.xml` in Google Search Console.

### Optional integrations

- `NEXT_PUBLIC_GA_ID` — Google Analytics 4
- `NEXT_PUBLIC_META_PIXEL_ID` — Meta Pixel
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — shows a floating WhatsApp Business button

## Project structure

```
app/            routes: (site) public pages, admin dashboard, SEO files
components/
  ui/           buttons, inputs, badges, lightbox…
  layout/       navbar, footer, loader, floating buttons…
  sections/     page sections (home/, menu, gallery, headers, closers)
  forms/        reservation, contact, newsletter
  animations/   scroll reveal, count-up, tilt
  admin/        admin-only components
lib/            db client, server actions, auth, email, validation, rate limiting
constants/      site config, menu data, content
prisma/         schema, migrations, seed
types/          shared TypeScript types
styles/         Tailwind theme + global styles
public/images/  photography from the design
```

## Notes

- The rate limiter is in-memory (per server instance). For multi-region serverless scale, swap `lib/rate-limit.ts` for a shared store such as Upstash Redis — the call sites won't change.
- Reservation "live availability" is an indicative UI element from the design; actual capacity decisions happen in the admin dashboard (accept / reject).
- Google Calendar sync is not included; reservation emails contain all details and the admin dashboard is the operational source of truth.
