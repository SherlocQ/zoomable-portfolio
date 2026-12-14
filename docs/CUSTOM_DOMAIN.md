# Custom domain for the portfolio (GitHub Pages) — runbook

Not done yet. The site is live at https://sherlocq.github.io/zoomable-portfolio/
(repo SherlocQ/zoomable-portfolio, deployed by `.github/workflows/deploy.yml`
through GitHub Actions — there is no gh-pages branch, so no `CNAME` file is
needed in the repo).

## 0. Decide the domain

- Apex domain, e.g. `chengchangqian.com` (the old Webflow site used this; the
  mirror is in `../site-mirror/`). Changing its DNS takes the Webflow site down.
- Or a subdomain, e.g. `portfolio.chengchangqian.com`, keeping the old site.

## 1. DNS at the registrar

Apex domain — four A records (and optionally AAAA), plus `www`:

| Type  | Host | Value               |
|-------|------|---------------------|
| A     | @    | 185.199.108.153     |
| A     | @    | 185.199.109.153     |
| A     | @    | 185.199.110.153     |
| A     | @    | 185.199.111.153     |
| AAAA  | @    | 2606:50c0:8000::153 |
| AAAA  | @    | 2606:50c0:8001::153 |
| AAAA  | @    | 2606:50c0:8002::153 |
| AAAA  | @    | 2606:50c0:8003::153 |
| CNAME | www  | sherlocq.github.io  |

Remove any old A / CNAME records that point elsewhere (e.g. Webflow).

Subdomain — one record:

| Type  | Host      | Value              |
|-------|-----------|--------------------|
| CNAME | portfolio | sherlocq.github.io |

## 2. GitHub settings

1. (Recommended first) Verify the domain for the account: github.com →
   Settings → Pages → Add a domain, then add the TXT record GitHub shows.
   This prevents domain takeover.
2. Repo SherlocQ/zoomable-portfolio → Settings → Pages → Custom domain →
   enter the domain → Save. Wait for the DNS check to pass (minutes to 24h).
3. Tick "Enforce HTTPS" once the certificate is issued.

## 3. Code change — only after step 2 is saved

The app is built under `/zoomable-portfolio/`; on a custom domain it lives at
the root:

- `vite.config.js`: production `base` `'/zoomable-portfolio/'` → `'/'`.
  Everything else derives from `import.meta.env.BASE_URL` (asset paths,
  routing in `App.jsx`, fonts, favicons, the 404 SPA fallback), so nothing
  else should need editing — grep for `zoomable-portfolio` to confirm.
- Build, then check `dist/index.html` and the CSS reference `/fonts/...`,
  `/favicon.svg` etc. without the old prefix.
- Push (after updating CLAUDE.md / DESIGN.md as usual). Pushing this before
  the custom domain is set breaks the github.io URL.

## 4. After it is live

- Open the domain and a deep link (e.g. `/process`, `/projects/project-account-iq`)
  — direct loads rely on `dist/404.html`.
- Confirm the Timeless fonts load (Network tab: `/fonts/timeless/*.woff2` → 200).
- The old `sherlocq.github.io/zoomable-portfolio/` URL redirects to the domain
  automatically.
- Update links that hard-code the old URL (LinkedIn profile, résumé PDF, etc.).
- If the domain came from Webflow, cancel the Webflow hosting plan.
