# PLATINUM ACADEMY

100% free, open-access trading education website built with Next.js 16, React 19, TypeScript, and Supabase Auth/Postgres. Coverage includes forex, XAU/USD gold, cryptocurrency, stocks, indices, technical and fundamental analysis, price action, SMC, risk management, trading psychology, strategy/backtesting, tools/indicators, and automation/robots. All courses, lessons, videos, and educational resources are free; there are no paid memberships, subscriptions, checkout flows, or locked premium tiers. Registration is optional and only supports account-synced progress/bookmarks. No live market feed, fabricated signal, performance claim, or unlicensed video is bundled.

## Production readiness at a glance

The application is configured to use Supabase Auth with cookie-backed sessions, per-user progress data, server-verified administrator access, and database RLS. The Supabase schema is in `supabase/schema.sql`. The site does **not** require a Supabase service-role key; do not create or expose one for this application. Real auth, database and video-provider behavior still requires your own project and credentials, followed by the manual checks below.

## 1. Create and configure Supabase

1. Create a Supabase organization/project in the region appropriate for your users. Save the database password in your password manager; it is not an application environment variable.
2. In **Project Settings → API**, copy the Project URL and the publishable/anon client key. Only the client key belongs in `NEXT_PUBLIC_*`; RLS is the security boundary. Never put a `service_role` key in this app, a `NEXT_PUBLIC_*` variable, a browser bundle, or chat.
3. In **SQL Editor**, open `supabase/schema.sql`, paste the complete file, and run it against the new project. The SQL creates the profile and content tables, auth-user profile trigger, explicit Data API grants, RLS policies, and the `is_admin()` helper. It is designed to be re-runnable; for an existing production database, take a backup and review changes before applying migrations.
4. To insert the eight user-supplied YouTube links into the database as published free lessons, run `supabase/seed-video-library.sql` after the schema. Re-running it is safe: it fills blank fields and republishes matching records without replacing nonblank admin-edited text or custom thumbnails. It uses clearly marked neutral bilingual placeholders because video metadata and embed permissions could not be verified in this workspace. Admins can edit the titles/descriptions/categories later in `/admin`.
5. Confirm that RLS is enabled and policies exist for the application tables. The schema grants public/authenticated users only the table privileges needed for RLS-filtered reads; writes are restricted to authenticated users and administrator policies, except a user's own progress and saved-course rows. You can inspect the result in SQL Editor:

   ```sql
   select c.relname as table_name, c.relrowsecurity as rls_enabled
   from pg_class c join pg_namespace n on n.oid = c.relnamespace
   where n.nspname = 'public' and c.relkind = 'r'
     and c.relname in ('profiles','categories','courses','lessons','learning_progress','video_watch_progress','saved_courses','articles','market_analysis','bots')
   order by c.relname;

   select tablename, policyname, roles, cmd
   from pg_policies where schemaname = 'public'
   order by tablename, policyname;

   select title, title_ar, video_provider, video_id, category, published
   from public.lessons
   where video_id in ('Q9xxS2uED2g','1G1liP9JQdU','H7N6jnJfkRM','hQcU-5-Nyrw',
                      'gnjiuWZ3xJE','aXMBPTVabi4','1Gfms_eUA_U','yFm8NnyFPh4')
   order by position;
   ```
   The last query should return all eight rows with `video_provider = 'youtube'` and `published = true`.
6. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` (local) or the deployment environment (production), then restart/redeploy. Never use a service-role key. With these variables present, the app server uses the anon key for public published-lesson reads; the SQL grants `SELECT` to `anon`, while RLS exposes only rows where `published = true`.
7. Verify anonymously in a private/incognito window, without signing in:
   - Open `/videos`; published lessons should load from Supabase.
   - Request `/api/library?type=lessons` with no cookies or Authorization header. Expect HTTP 200 and `configured: true`; check that all eight IDs are in the returned `items`.
   - If the API returns HTTP 500, check Supabase URL/key, Data API availability, the `lessons` columns, grants, and the `Read published lessons` RLS policy. If it returns `configured: false`, the app server has not received the environment variables.

   This verifies app-level anonymous access, not that YouTube itself allows each video. YouTube availability and embedding must still be tested by opening each card and starting playback; the player reports **Verified and playable** only after a `PLAYING` event, distinguishes known embedding/unavailable errors, and offers an Open on YouTube link.
8. In **Authentication → Providers**, enable Email/password. Configure email confirmation and a production SMTP provider before launching publicly; the default email sender may be unsuitable or rate-limited for production.
9. In **Authentication → URL Configuration**, set the production Site URL and add allowed redirect URLs for:
   - `http://localhost:3000/auth/callback` for local development;
   - `https://YOUR_PRODUCTION_DOMAIN/auth/callback`;
   - each Vercel Preview callback URL you actually use (or a narrowly scoped Supabase-supported wildcard for this project's Vercel preview domain).

   Registration and password reset build their callback URLs from the active site origin and return through `/auth/callback`. Do not allow broad, unrelated redirect domains.

### Required and optional environment variables

Copy `.env.example` to `.env.local` for local work. In Vercel, enter values under **Project → Settings → Environment Variables**. Use separate values/targets as appropriate for Preview and Production.

| Variable | Required? | Where to find / use |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes for real auth/data | Supabase **Project Settings → API → Project URL**. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes for real auth/data | Supabase **Project Settings → API → publishable/anon client key**. It is intentionally public; RLS must remain enabled. |
| `NEXT_PUBLIC_SITE_URL` | Yes for production sitemap | Canonical public origin, e.g. `https://academy.example.com`, with **no trailing slash**. |
| `VIDEO_PRIVATE_ALLOWED_HOSTS` | Optional | Comma-separated additional hostname allowlist enforced by the server when admins save private-video URLs. Hostnames only; never put URLs, paths, or credentials here. |
| `NEXT_PUBLIC_VIDEO_PRIVATE_ALLOWED_HOSTS` | Optional | The same additional hostnames for the playback component's client-side allowlist. It is public configuration, not a secret. |

The built-in private-video hosts are `player.vimeo.com`, `stream.mux.com`, and `iframe.mediadelivery.net`. If using another provider, add its verified playback hostname to **both** allowlist variables, then redeploy. `.env.example` shows their current default entries. No service-role key is needed or read by the code.

For local development:

```bash
npm ci
cp .env.example .env.local
# Edit .env.local with your own Supabase URL/key and local/public site URL.
npm run dev
```

Do not commit `.env.local`. Keep the public anon/publishable key distinct from database passwords and all provider secrets.

## 2. Create the first administrator safely

1. With the deployed or local site configured, register a real account using the email you intend to administer with and confirm it through email.
2. In Supabase **SQL Editor**, promote only that confirmed account. Replace the quoted value with the exact account email you own; do not add a role to signup metadata.

```sql
update public.profiles as p
set role = 'admin'
from auth.users as u
where u.id = p.id
  and lower(u.email) = lower('YOUR_CONFIRMED_ADMIN_EMAIL')
returning p.id, p.email, p.role;
```

3. Check the returned row is the intended account and has role `admin`. Sign in again, then open `/admin`.
4. Use `/admin` to create/manage bilingual courses, lessons, articles, educational analysis, bots, categories, and member roles. Admin APIs verify the signed-in user's role on the server, and RLS independently restricts database operations. Never promote an account by editing client-side data.

A non-admin must receive a forbidden response from admin APIs; an unauthenticated user must not access the dashboard or progress APIs. Avoid promoting multiple administrators unless necessary.

## 3. Add real video sources

No video IDs or private media sources are bundled. Add only media you own or are licensed to use.

1. Sign in as the confirmed admin and open **`/admin` → Content type → Video lessons**.
2. Enter the required English title/description and Arabic title/description, category, duration, and optional course UUID.
3. Choose a provider:
   - **YouTube:** paste the actual 11-character video ID or a supported official HTTPS URL (`youtube.com/watch`, `youtu.be`, `/embed`, `/shorts`, or `/live`). The server validates and normalizes it, then the page uses YouTube's IFrame API with standard playback controls, fullscreen, responsive sizing, and localized unavailable/restricted-source messages.
   - **Private video URL:** enter the real HTTPS player URL or direct media URL supplied by your provider. The host must be one of the built-in or configured allowlisted hostnames. Direct MP4, WebM, and HLS `.m3u8` files use native controls; HLS uses native playback where available and loads hls.js on demand otherwise. Approved iframe players receive fullscreen and playback permissions.
   - **Thumbnail:** paste an HTTPS image URL or upload a JPG, PNG, or WebP file (maximum 5 MB). The schema creates a public `lesson-thumbnails` bucket with admin-only write access; upload requires the latest `supabase/schema.sql` policies to be applied.
4. Publish only after bilingual copy and a valid video source are present. Draft lessons can remain source-free and show a no-source placeholder when previewed. The public library reads published lesson rows from Supabase, and category filters, bilingual card copy, related videos, search, and view-progress resume are connected. Anonymous browsing saves watch positions/completion in the browser; signed-in students can sync watch positions and completion when Supabase is configured.

**Private media limitation:** in keeping with the free, registration-optional policy, all published lessons—including private-hosted lesson records—are available without signing in. That means a published private playback URL is returned to visitors and can be inspected in browser tools; treat it as public, not as a credential. Use media you are willing to make openly accessible and configure provider-side origin/privacy controls where available. The app validates the hostname but does not implement a server-side provider API or mint/refresh expiring playback tokens. Do not store provider API credentials in lesson fields or browser variables. If your provider requires authenticated, per-view signed URLs, those are not supported until a server-side signing endpoint is built and tested.

## 4. Deploy to Vercel

1. Ensure the reviewed production code is on the Git branch you intend to deploy. Connect the GitHub repository in Vercel and import the project. A non-production branch normally creates a Preview deployment; use the repository's configured production branch for Production.
2. Select the **Next.js** framework preset. Use the standard settings: install `npm ci`, build `npm run build`, and let Vercel detect the Next.js output directory. No custom output directory or service-role credential is needed.
3. Add the environment variables above under Vercel Project Settings. Set at least `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` for Production. Add the two video allowlist variables only when using extra private-video hosts. Apply Preview variables too if Preview deployments are used for Supabase auth testing.
4. Deploy a Preview first. In Supabase URL Configuration, ensure that Preview's `/auth/callback` origin is explicitly allowed. Verify registration, email confirmation, sign-in, sign-out, recovery, dashboard redirect/access, and role-gated admin actions against that project.
5. Add the production custom domain in Vercel and configure its DNS as Vercel instructs. Update `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain and Supabase Site URL/allowed callback URLs to match it exactly; redeploy after environment changes.
6. Test the production domain and email links end to end. Confirm `/sitemap.xml` contains canonical URLs, only published learning content is public, anonymous visitors can open every published lesson, and an ordinary member cannot use admin APIs.

There is no `vercel.json` requirement for this Next.js app. Vercel supplies `NODE_ENV` and deployment metadata automatically. Avoid putting secrets in `NEXT_PUBLIC_*`; the only Supabase value exposed to the browser is the publishable/anon key, protected by RLS.

## 5. Production verification checklist

Run locally before merging/releasing:

```bash
npm ci
npm run verify
```

`npm run verify` runs TypeScript validation, unit tests, the production build, and a production-dependency audit. Current automated tests cover calculator math/validation and YouTube ID format; they do not simulate Supabase or video-provider services.

After configuring real services, manually verify in a browser:

- Signup → confirmation email → `/auth/callback` → dashboard; login; logout; forgot password → email → update password.
- Unauthenticated `/dashboard` redirects to `/login`; unauthenticated `/api/progress` returns 401.
- A regular authenticated user cannot read/write another user's progress or call admin APIs; an admin can perform only intended content/role operations.
- Public users see only published educational content, including all published video lessons; signing in is optional for access.
- A real authorized YouTube ID embeds, a configured private URL plays, and invalid/unapproved hosts are rejected.
- Test Arabic/English switching, RTL, mobile breakpoints, and production email links on the deployed host.

Do not mark provider workflows verified until these checks have been run against your actual Supabase project and media provider. SQL in `supabase/schema.sql` has not been applied to an external project from this workspace.

## Included product capabilities

- English/Arabic navigation and RTL layouts; 14 dedicated free market/topic learning paths with beginner/intermediate/advanced outlines and interactive topic quizzes; searchable bilingual trading glossary; academy curriculum and course pages; searchable video library; market analysis; trading-bot education; risk calculators; blog; Exness broker information; dashboard; and admin studio.
- Supabase Auth forms for registration, sign-in, sign-out, password reset, and password update; cookie-backed session handling and protected dashboard routing.
- RLS-scoped learning progress and saved courses, and server-verified admin CRUD/role management.
- YouTube and allowlisted private video playback, with deliberate no-source placeholders and no fabricated media.
- Position sizing, risk/reward, USD-quoted major-FX pip estimate, and local trading journal. Formulas live in `src/lib/calculators.ts`.
- Official Telegram channel: <https://t.me/PlatinumFx113>.

Trading carries substantial risk. Content is educational, not financial advice or a recommendation. Calculators are estimates and do not account for all broker contract conventions, fees, currency conversion, execution, or slippage.
