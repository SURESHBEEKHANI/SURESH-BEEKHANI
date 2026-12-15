# Velnix Solutions Website

## Deployment and DevOps Document

| Document field | Value |
|---|---|
| Document status | Deployment guide |
| System | Velnix Solutions public website |
| Hosting | Vercel |
| Database | Supabase |
| Build output | `dist/` |
| CI validation | GitHub Actions |

## 1. Hosting Architecture

Vercel builds and hosts the Vite/React single-page application. API handlers in `api/` run server-side and use Supabase for newsletter subscriptions and contact submissions. Vercel's SPA rewrite serves `index.html` for client-side routes. Supabase also provides blog, authentication, and media features.

Newsletter subscriptions are stored in the existing `public.newsletter_signups` table. The checked-in SQL migrations add subscription status, source, and timestamps without dropping existing signups.

## 2. Environment Configuration

Configure these variables in Vercel under **Project → Settings → Environment Variables**:

| Variable | Required value | Scope |
|---|---|---|
| `SUPABASE_URL` | Supabase project URL for server-side functions | Production, Preview, Development |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role key for server-side functions | Production, Preview, Development |

For local development, create `.env.local` from `.env.example` and configure the same server-side variables. `npm run dev` serves the Vite frontend and API routes locally.

Never expose the service-role key with a `VITE_` prefix or in client-side code. Browser-facing Supabase features continue to use the anon key and database RLS policies.

## 3. Build, CI, and Deployment

Run locally:

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
```

`.github/workflows/ci.yml` runs these validation steps for pull requests and pushes to `main`. Production deployments from `main` and pull-request previews are handled by Vercel Git integration; GitHub Actions intentionally does not deploy a second time.

In Vercel, connect the repository, select `main` as the production branch, and enable preview deployments for pull requests. Vercel should use `npm run build` and `dist` as the output directory, as also specified in `vercel.json`.

## 4. Newsletter Data and API

- `POST /api/subscribe-newsletter` validates and normalizes email addresses, accepts only the known form sources, and writes to `public.newsletter_signups`.
- A unique constraint on normalized `email` prevents duplicate subscribers.
- Database errors return a generic user-facing message; logs do not include connection strings or subscriber addresses.

## 5. Contact Data and API

- `POST /api/contact-submission` validates inquiry fields and inserts into `public."Contact Us"` using the server-side service-role key.
- Run `supabase/contact-submission-server-write.sql` to remove public table access; never add an anonymous insert policy for contact records.
- The contact form uses a honeypot field and returns a generic failure message with the direct contact email.

## 6. Existing Newsletter Data

The migration reuses the existing Supabase table and preserves its current rows. Newsletter addresses are normalized as part of migration.

## 7. Deployment Verification

1. Apply `supabase/newsletter-signups-supabase.sql` followed by `supabase/remove-newsletter-unsubscribe.sql`.
2. Confirm Vercel has `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` configured for Production, Preview, and Development.
3. Open the Vercel preview and directly load/refresh `/blogs` and `/portfolio`.
4. Confirm `/rss.xml`, `/sitemap.xml`, and `/llms.txt` serve static files.
5. Submit a valid newsletter address and verify one normalized record appears in `public.newsletter_signups`.
6. Submit the same address with different casing and verify no duplicate is created.
7. Verify invalid email, unsupported source, and database failure return visible errors without exposing internal details.

## 8. Secret and Platform Cleanup

Repository configuration no longer contains service credentials or deployment tokens. Configure secrets only in Vercel's environment controls. Existing legacy cloud resources, deployed functions/data, old GitHub environment/repository secrets, or platform-side integration variables are managed outside this repository; an authorized project administrator must remove or revoke them after the data migration and production cutover are verified.

Do not add `.env`, `.env.local`, database exports, or secret files to Git. `VITE_*` variables are public and must never contain database credentials.
