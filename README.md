<div align="center">

# Achraf Taffah — Java & Spring Boot Backend Engineer Portfolio

**Microservices, PostgreSQL query tuning, and reliable REST APIs — showcased with an interactive 3D architecture scene, live browser demos, and an incident-style SQL performance lab.**

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-0D744A?style=flat-square&logo=netlify&logoColor=white)](https://achraf-taffah-portfolio.netlify.app/)
[![GitHub Pages](https://img.shields.io/badge/Mirror-GitHub%20Pages-181717?style=flat-square&logo=github&logoColor=white)](https://achraftaffah.github.io/portfolio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Achraf%20Taffah-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/achraf-taffahb679a01aa)
[![Open to Roles](https://img.shields.io/badge/Status-Open%20to%20backend%20roles-2FBF83?style=flat-square)](mailto:taffahachraf184@gmail.com)

<br />

<img src="public/img/og.png" alt="Achraf Taffah — Java and Spring Boot Backend Engineer Portfolio Preview" width="840" />

</div>

---

## About

Personal portfolio for **Achraf Taffah**, a **Java 21 & Spring Boot backend engineer** based in **Casablanca, Morocco (GMT+1)** and open to backend roles (remote or Casablanca).

Nearly 3 years of hands-on experience building critical, high-volume systems across **healthcare**, **banking**, **messaging**, and **transport** — currently serving as technical owner of the radiotherapy module inside a multi-facility hospital information system (**HIS v2** at Binarios IT, T2S Group).

## Highlights

- **Interactive 3D Microservices Hero** — Zero-dependency HiDPI canvas scene depicting a 3-tier distributed architecture (`API Gateway`, `Keycloak`, `Spring Boot`, `Kafka`, `Redis`, `PostgreSQL`, `DICOM / PACS`) with drag-to-orbit camera controls, live animated packet flow, hover inspection, instant dark/light re-shading, and `prefers-reduced-motion` support.
- **Selected Work (Interactive Browser Demos)**
  - **Patient Record Management SaaS** — production healthcare platform: search/filter patients, records, appointments, and billing (`Spring Boot`, `Spring Cloud`, `Spring Batch`, `PostgreSQL`, `Keycloak`, `React`, `Redux`).
  - **Secured Payment Module (ENSET ERP)** — student payment portal with 3-D Secure verification, receipts, and finance office reconciliation (`Spring Cloud`, `Keycloak`, `MySQL`, `React.js`).
  - **Ajincodew Academy** — founder-built course landing page and admin dashboard for courses, clients, and payments (`Angular`, `TypeScript`, `RxJS`, `Supabase`, `Chart.js`).
  - **Oncology & Radiotherapy Module (HIS v2)** — enterprise case study featuring treatment planning, RT session scheduling, and `DICOM` interoperability with `PACS` / `RIS`.
- **PostgreSQL N+1 Performance Lab** — Guided, browser-only incident sandbox to reproduce a slow orders API, read its SQL log, inspect `EXPLAIN (ANALYZE, BUFFERS)`, add a missing foreign-key index, compare loading strategies (lazy N+1, `JOIN FETCH`, `@BatchSize(100)`), and re-run benchmarks.
- **Experience Timeline** — Five positions across healthcare, banking, messaging, and freight transport with expandable technical highlights.
- **Filterable Skills Ledger** — 81 backend, data, architecture, security, DevOps, testing, AI/LLM, and frontend skills with live instant search.
- **Education & Credentials** — State Engineer degree in Software Engineering & Distributed Computer Systems (ENSET Mohammedia), 2nd place ENSET Hackathon 2023, HackerRank (Java, SQL, Node.js), Cisco NDG Linux Unhatched, and Zenika Kafka & Node.js Speed Training.
- **Recruiter-Friendly Contact** — One-click copy for email/phone/links plus a validated contact form relaying straight to `taffahachraf184@gmail.com` via FormSubmit AJAX, with honeypot spam protection and direct `mailto:` fallback.
- **Editorial Dark & Light Themes** — Obsidian dark theme by default and warm paper light theme across every section, dialog, and the 3D scene, persisted in `localStorage`.

## Tech Stack

| Area | Technologies |
| --- | --- |
| **Framework** | Angular 22 (standalone components, signals, zoneless, `OnPush`) |
| **UI & Styling** | Angular Material 22, SCSS, custom design tokens, `@fontsource-variable` (Inter Tight, Inter, JetBrains Mono) |
| **3D Visualization** | Custom perspective 3D projection engine on HiDPI HTML5 Canvas (zero external 3D libs) |
| **Testing & Tooling** | Vitest, TypeScript 6, Prettier, GitHub Actions |
| **SEO & Discovery** | JSON-LD `@graph` (`Person`, `WebSite`, `ProfilePage`, `ItemList`), Open Graph, Twitter Cards, image `sitemap.xml`, `robots.txt`, `llms.txt`, rich `<noscript>` fallback |

## Getting Started

Requires **Node.js 22+** and **npm 10+**.

```bash
git clone https://github.com/achraftaffah/portfolio.git
cd portfolio
npm install --legacy-peer-deps
npm start          # dev server → http://localhost:4200
npm run build      # production build → dist/portfolio/browser
npm test           # unit tests (Vitest)
```

> `--legacy-peer-deps` is used because the Angular Material patch line is slightly ahead of `@angular/core` in `package.json`.

## Project Structure

```text
public/
  favicon.svg, robots.txt, sitemap.xml, llms.txt, site.webmanifest
  img/achraf.jpg, img/og.png
src/
  index.html                  SEO meta, Open Graph, Twitter Cards, JSON-LD, <noscript> summary
  styles.scss                 Global stylesheet entry point
  styles/                     tokens, theme, base, typography, controls, reveal, material, motion, demos
  app/
    app.ts/html/css/config.ts App shell, scroll progress bar, Material providers
    core/
      data/                   Typed content (person, hero, projects, experience, skills, credentials, contact)
      icons.ts                Inline SVG icon registry
      theme.service.ts        Dark/light theme signal, persistence, and meta theme-color
    shared/                   Reveal directive and formatting/clipboard utilities
    features/
      header/                 Sticky navigation with active scroll-spy and theme toggle
      hero/                   Positioning, stats, and interactive 3D microservices scene (hero-scene.*)
      projects/               Project showcase, enterprise case study, and interactive demos/
      experience/             Career timeline with expandable highlights
      performance/            Performance Lab teaser and interactive SQL tuning dialog (lab/)
      skills/                 Searchable ordered skill ledger
      credentials/            Education, hackathon award, certifications, languages, interests
      contact/                Copyable links and validated FormSubmit AJAX form
      footer/                 Clean navigation footer
```

## Contact Form Setup

Form submissions are delivered to **taffahachraf184@gmail.com** via [FormSubmit](https://formsubmit.co/) (no backend or API key required).

- Implemented in `src/app/features/contact/contact.service.ts` with `_replyto`, `_subject`, `_template: table`, `_captcha: false`, `_url`, and `_honey` honeypot fields.
- Checks `success === "true"` explicitly, times out cleanly after 15 seconds, and shows a direct `mailto:` fallback on error.
- **One-time activation:** after the first submission on a new inbox, click the “Activate Form” link sent to `taffahachraf184@gmail.com`.

## SEO & Deployment

- **Primary canonical URL:** `https://achraf-taffah-portfolio.netlify.app/` (kept single-source across `src/index.html`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `contact.service.ts` to avoid duplicate-content issues).
- **GitHub Pages mirror:** automatically built and deployed on pushes to `main` via `.github/workflows/deploy.yml` (`https://achraftaffah.github.io/portfolio/`).
- **Custom domain tip:** if you switch domains, update `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `@id`/`url`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `FORM_PAGE_URL` in `src/app/features/contact/contact.service.ts`.

## Contact

- **Email:** [taffahachraf184@gmail.com](mailto:taffahachraf184@gmail.com)
- **LinkedIn:** [linkedin.com/in/achraf-taffahb679a01aa](https://linkedin.com/in/achraf-taffahb679a01aa)
- **GitHub:** [github.com/achraftaffah](https://github.com/achraftaffah)
- **CV:** [Download Resume](https://drive.google.com/drive/folders/1gRe74BmHGkwrhCzu9K5OiweoPhan-EcL)
