# Hans Mentor — Minimal Starter (Next.js 16 + Tailwind, JS-only)

**What you get**
- Next.js 16 (App Router) — JavaScript only (no TypeScript).
- TailwindCSS prewired for Next 16 (`@tailwindcss/postcss`).
- Members-only gate for `/videos` via a simple cookie set by `/member/verify`.
- Join page with a dev sign-in link (no email/SMS yet).
- Clean, production-safe defaults that build on Vercel without extra config.

## Deploy steps (GitHub → Vercel)
1. Upload these files to your GitHub repo (root). Commit to `main`.
2. In Vercel, the project will build automatically.
3. When it's **Ready**, click **Visit** to open the site.

## Test members area
- Go to `/member/join` and click **Dev sign-in**.
- You’ll be redirected to `/videos` (cookie `member=1` set).

## Next steps
- Replace the dev sign-in with your email magic-link or OAuth.
- Build the videos list from your data source (JSON/MDX/DB), then render them on `/videos`.
- Point your domain in Vercel → Project → Settings → Domains.
