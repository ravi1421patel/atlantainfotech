# Atlanta Infotech Website

A Next.js App Router website for Atlanta Infotech, serving prospective clients in India and internationally.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4 with custom responsive design system
- SEO metadata, sitemap.xml and robots.txt
- GitHub Actions CI (Node.js 22)

## Run locally
```bash
npm install
npm run dev
```

## Current implementation
Public pages: Home, About, Services and service detail pages, Dedicated Developers, Industries, Portfolio, Blog, Careers, Contact, Privacy and Terms. Homepage includes a 10-item testimonial slider. Demo testimonials, capability portfolio cards, legal copy and contact details are placeholders and must be replaced/approved before public launch.

## Remaining launch work
- Connect PostgreSQL, admin authentication/RBAC, CMS, CRM and secure contact-form submission.
- Configure SMTP, WhatsApp destination, media storage, privacy/terms and real company details.
- Add verified client testimonials, approved case studies and final SEO copy.
- Select Next.js-compatible hosting and configure production secrets/domain.
- Add end-to-end tests, accessibility checks and security review.

GitHub Actions validates pushes to `dev` and `main`, and pull requests targeting `main`. It does not itself provide hosting.
