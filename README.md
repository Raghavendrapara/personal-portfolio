# personal-portfolio

Personal site of Raghavendra Singh Chauhan. Astro (static output), deployed on Vercel with Vercel Web Analytics and Speed Insights.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Where things live

| What | Where |
|---|---|
| Name, intro, summary bullets, socials, experience, external writing | `src/site.ts` |
| Case studies (Markdown) | `src/content/projects/*.md` — a new file appears on the homepage, `/projects/<file>`, sitemap and RSS |
| Photo | drop `public/me.jpg` (portrait, ~3:4) and set `photo: '/me.jpg'` in `src/site.ts` |
| Resume | `public/resume.pdf` |
| Styles | `src/styles/global.css` (light/dark follow the OS) |

Case-study front matter: `title, name, blurb, description, date, order, stack, tags, repo?, demo?, abstract?, draft?`.
Architecture diagrams use inline SVG with the `dg-*` classes in `global.css`.

## Deploy (one time)

1. vercel.com → Add New → Project → import `Raghavendrapara/personal-portfolio`. Framework auto-detects as Astro; no settings to change.
2. Project → Analytics → Enable (Web Analytics). Project → Speed Insights → Enable. The tracking components are already in `src/layouts/Base.astro`.
3. Project → Settings → Environment Variables: `SITE_URL=https://<your-domain>` (used for canonical URLs, sitemap, RSS). Redeploy.
4. Project → Settings → Domains → add your domain, then set the DNS records Vercel shows at your registrar (apex: A record; `www`: CNAME). HTTPS is automatic.

Every push to `main` deploys to production; every other branch/PR gets its own preview URL.

## Moving off GitHub Pages

Once the new domain is live, replace the old `rc-says` homepage with a one-line notice + link (or a `<meta http-equiv="refresh">` to the new domain) so existing links and search results carry over.
