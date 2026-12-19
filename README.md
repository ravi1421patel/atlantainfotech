# Atlanta Infotech Website

A Next.js App Router website for Atlanta Infotech, serving prospective clients in India and internationally.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4 with custom responsive design system
- SEO metadata, sitemap.xml and robots.txt
- GitHub Actions CI (Node.js 22)
- Cloudflare Workers + D1 (SQLite) for private contact-lead storage

## Run locally
```bash
npm install
npm run dev
```

## Contact leads backend

The contact form sends submissions to a separate Cloudflare Worker. The Worker stores records in the private D1 table `contact_leads`. The composite unique constraint covers name, work_email, phone, company, service and project_description. An identical submission is rejected; changing the project description creates a separate lead. Each row has an auto-incrementing primary key and created_at / updated_at timestamps.

### Cloudflare setup (one-time)
1. Install Wrangler: `npm install --save-dev wrangler` (or use `npx wrangler`).
2. From the `worker` directory, create the database: `npx wrangler d1 create atlantainfotech-contact-leads`.
3. Copy the returned database ID into `worker/wrangler.toml`, replacing `REPLACE_WITH_D1_DATABASE_ID`.
4. Apply the schema: `npx wrangler d1 migrations apply atlantainfotech-contact-leads --remote`.
5. Set the private JSON-export token: `npx wrangler secret put EXPORT_TOKEN` and enter a long random value when prompted.
6. Deploy: `npx wrangler deploy`.
7. In GitHub repository Settings → Secrets and variables → Actions → Variables, add `CONTACT_API_URL` with the deployed Worker base URL (for example, the Worker URL Cloudflare prints after deployment). This is a public API endpoint, not a secret.
8. Re-run the GitHub Pages deployment workflow on `dev`.

The JSON export is available at `/admin/export` and requires an `Authorization: Bearer <EXPORT_TOKEN>` header. Never put EXPORT_TOKEN in website code or GitHub Pages variables prefixed with NEXT_PUBLIC_.

Allowed browser origins are the GitHub Pages origin and localhost for development. Add the final custom website origin to `ALLOWED_ORIGINS` in `worker/src/index.js` before switching domains.

CAPTCHA and email notifications are intentionally not included yet. The API stores enquiries only; email delivery can be added separately after choosing a provider.

## Current implementation
Public pages: Home, About, Services and service detail pages, Dedicated Developers, Industries, Portfolio, Blog, Careers, Contact, Privacy and Terms.

## Remaining launch work
- Complete Cloudflare D1 creation, set database ID and deploy the Worker.
- Set the GitHub Actions CONTACT_API_URL variable and redeploy the frontend.
- Add optional email notifications and CAPTCHA later.
- Configure domain, final company details, privacy/terms, approved testimonials and case studies.
- Add end-to-end tests, accessibility checks and security review.

GitHub Actions validates pushes to `dev` and `main`. GitHub Pages hosts the static frontend; the Cloudflare Worker is a separate backend service.
