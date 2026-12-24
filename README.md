# FitCore Fitness & Yoga

A complete, performance- and SEO-audited website for a chain of gyms and yoga studios, built for **Internship Stage 4 – Quality & Launch**.

## Tech Stack
- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 + centralized CSS design tokens (`src/app/globals.css`)
- **Testing:** Vitest + React Testing Library (`@vitest/coverage-v8`), Playwright
- **Auditing:** Google Lighthouse, Schema.org JSON-LD
- **CI/CD & Hosting:** GitHub Actions (`.github/workflows/ci.yml`), Vercel

## Environment Configuration
Copy `.env.example` to `.env.local` for local development:
```bash
NEXT_PUBLIC_SITE_URL=https://fitcore-fitness-system.vercel.app
```

## Commands
- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript compiler check
- `npm run test:coverage` — Run Vitest unit/component tests with HTML & LCOV coverage
- `npm run test:e2e` — Run Playwright end-to-end tests

## Submission Links
- **Live Website URL:** *(Pending Vercel deployment)*
- **GitHub Repository:** *(Pending GitHub push)*
- **CI/CD Pipeline:** *(Pending GitHub Actions run)*
- **Demo Video:** *(Pending manual screen recording — see `docs/DEMO_SCRIPT.md`)*
