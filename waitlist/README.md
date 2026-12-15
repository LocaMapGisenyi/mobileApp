# LocaMap public signup

Standalone Vite app for the public French and English LocaMap signup page. It is designed to deploy as a Vercel project rooted at `waitlist/`, separately from the Expo app and the admin project.

## Local development

Use Node.js 24 and npm, matching the main repository.

```powershell
Copy-Item .env.example .env.local
npm ci
npm run dev
```

The local page is served at `http://localhost:8099`. Set these public client variables in `.env.local`:

```text
VITE_SUPABASE_URL=https://uwoesteqkprwitnhfmes.supabase.co
VITE_SUPABASE_ANON_KEY=<the project's public anon key>
VITE_PUBLIC_SITE_URL=http://localhost:8099
```

Use only the Supabase public anon/publishable key. Never use the service role key in this browser application. Local builds can be checked with `npm run build` and previewed with `npm run preview`.

## Supabase Auth redirect

The page creates accounts in the current staging project `uwoesteqkprwitnhfmes`. It stores `full_name` and `signup_intent` in Supabase Auth user metadata. `signup_intent` is a preference for the account journey and does not grant host or admin access.

Before hosted confirmation links can work, add these exact URLs to **Supabase Dashboard → Authentication → URL Configuration → Redirect URLs**:

- Local development: `http://localhost:8099/auth/callback`
- Hosted: `https://<public-domain>/auth/callback`

Keep Supabase email confirmation enabled. The page's public site URL is used to set `emailRedirectTo`; the Vercel domain and Supabase redirect allowlist must agree.

## Vercel project

Create a third Vercel project from this repository and set:

- **Root Directory:** `waitlist`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm ci`

Add the following Project Environment Variables for Preview and Production as appropriate:

- `VITE_SUPABASE_URL` — current staging project's public URL.
- `VITE_SUPABASE_ANON_KEY` — current staging project's public anon/publishable key.
- `VITE_PUBLIC_SITE_URL` — the canonical public HTTPS domain, without a trailing slash.

After assigning the public domain, add its `/auth/callback` URL in Supabase and redeploy the Vercel project so the confirmation emails use the canonical URL. No Vercel or Supabase secret is needed by the page. The current user has not supplied a public domain, so do not guess one.

## Content notes

The site intentionally has no signup blocker. No draft legal text is represented as final and no links to unpublished legal documents are shown. Add approved terms and privacy links when they are ready.
