# Achraf Taffah — Backend Engineer Portfolio

Personal portfolio for **Achraf Taffah**, a Java & Spring Boot backend engineer in Casablanca, Morocco. Built as a single-page Angular 22 application with Angular Material 22, a custom dark/light theme, and interactive product demos.

## Highlights

- **Hero** — positioning, availability, quick stats, CV link, and a tabbed Java code window.
- **Selected work** — three interactive product demos you can use in the browser:
  - Patient Record Management SaaS — search/filter, patient records, appointments, and billing.
  - Secured Payment Module — fees, checkout, verification code, receipts, and an office view.
  - Ajincodew Academy — landing page, dashboard, courses, and payments.
  - Plus the enterprise Oncology & Radiotherapy Module case study.
- **Experience** — five roles with expandable highlights.
- **Performance lab** — a focused teaser on the page opens a full interactive lab dialog for a slow orders API. The lab is gated like a real incident: reproduce the request and read its SQL log, inspect `EXPLAIN (ANALYZE, BUFFERS)` on the suspicious repeated query, create a missing FK index, choose a loading strategy (lazy N+1, `JOIN FETCH`, or `@BatchSize(100)`), then rerun the benchmark and prove the gain. Uses a browser-only sandbox schema with orders/order_items and no private or employer data.
- **Skills & stack** — 81 skills ordered by area, with live filtering.
- **Credentials** — education, certifications, hackathon result, languages, and interests.
- **Contact** — copyable contact details plus a validated form that emails submissions straight to `taffahachraf184@gmail.com` through FormSubmit AJAX, with honeypot spam protection and a direct-email fallback if sending fails.
- **Theme** — deep evergreen dark theme by default, warm neutral light theme across every section (header, hero, projects, contact, footer, and both dialogs), persisted in `localStorage`.

## Stack

- Angular 22 (standalone components, signals, zoneless, OnPush)
- Angular Material 22 (icons, dialogs, snackbar) with custom CSS variables
- SCSS with a small shared demo stylesheet (`src/styles/_demos.scss`)
- Self-hosted variable fonts via `@fontsource-variable`: Inter Tight (headings), Inter (body), JetBrains Mono (code)
- No router — single-page layout with native smooth scrolling and scroll-spy navigation

## Getting started

Requires Node 22+ and npm 10+.

```bash
npm install --legacy-peer-deps
npm start          # ng serve → http://localhost:4200
npm run build      # production build → dist/portfolio/browser
npm test           # unit tests (Vitest)
```

`--legacy-peer-deps` is needed because the Angular Material patch version is slightly ahead of the Angular core line in this project.

## Project structure

```
public/                 favicon, portrait, OG image, robots.txt, sitemap.xml, manifest
src/index.html          SEO meta, JSON-LD, theme anti-flash script
src/styles.scss         Design tokens (dark + light), base styles, Material theme mapping
src/styles/_demos.scss  Shared UI for the three interactive demos
src/app/
  app.ts/html/config.ts App shell, scroll progress, Material providers
  core/
    portfolio-data.ts   Typed content for every section
    icons.ts            Inline SVG icons registered with MatIconRegistry
    theme.service.ts    Theme signal + persistence + meta theme-color
    reveal.directive.ts Scroll-reveal directive (respects reduced motion)
  components/           header, hero, projects, experience, performance teaser, skills,
                        credentials, contact, footer
  demos/                Patient, ENSET payment, Academy demos + their dialog shell,
                        plus the Performance Lab dialog (performance-lab.*)
```

## Contact form

Submissions are delivered to **taffahachraf184@gmail.com** by [FormSubmit](https://formsubmit.co/), a no-backend form-to-email relay. It works on the Netlify deploy, any other static host, and local dev — there is no preview simulation.

- `src/app/components/contact.ts` validates the fields, then `POST`s JSON to `https://formsubmit.co/ajax/taffahachraf184@gmail.com`.
- The payload includes `name`, `email`, `_replyto` (so replying to the email answers the recruiter), `company`, `reason`, `message`, plus FormSubmit controls: `_subject` (includes reason and name), `_template: table`, `_captcha: false`, `_url` (production page URL), and `_honey` (the hidden honeypot field).
- FormSubmit returns HTTP 200 even for rejected requests, so the code checks `success === "true"` explicitly. Network failures, timeouts (15s), and rejected submissions show the inline error with the direct `mailto:` fallback.
- **One-time activation:** FormSubmit requires the inbox owner to click the “Activate Form” link it emails to `taffahachraf184@gmail.com` after the first submission. Check Spam/Promotions if it is not in the inbox. Submissions sent before activation are held for 30 days and delivered once activated.
- To change the destination inbox or page URL, update `FORM_ENDPOINT` / `FORM_PAGE_URL` in `src/app/components/contact.ts` (and activate the new address once).
- FormSubmit retains submissions for 30 days on its side; it does not require an account or API key.

## SEO & deployment

- Title, description, canonical URL, Open Graph, Twitter cards, and `Person` / `WebSite` / `ProfilePage` JSON-LD live in `src/index.html`.
- `public/robots.txt` and `public/sitemap.xml` are copied to the build output.
- Production URL is `https://achraf-taffah-portfolio.netlify.app/`. If you change domains, update the canonical/OG URLs, JSON-LD IDs, `robots.txt`, and `sitemap.xml`.
- Build the static site with `npm run build` and deploy `dist/portfolio/browser` to Netlify (or any static host).
# portfolio
