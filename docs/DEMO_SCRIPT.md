# Final Demo Walkthrough Script (5–7 Minutes)

1. **Introduction (0:00–0:45):** Introduce FitCore Fitness & Yoga (Stage 4 Quality & Launch project) and tech stack (Next.js 16 App Router, TypeScript, Tailwind CSS, Vitest, Playwright, Lighthouse).
2. **Website Pages & Responsive Design (0:45–2:15):** Tour Home, Programs, Yoga, Trainers, Membership, Schedule (demonstrate category filters), Locations, Contact (demonstrate validation & demo notice), and 404 page. Resize to mobile (375px) and show the hamburger menu.
3. **Dark Mode & Design Tokens (2:15–3:00):** Toggle light/dark mode in the navbar, refresh to show `localStorage` persistence with zero flash, and briefly show `src/app/globals.css` CSS variables.
4. **Performance & SEO (3:00–4:30):** Show `docs/PERFORMANCE_COMPARISON.md` (Lighthouse 100 Performance, 100 SEO, 96 Accessibility, 100 Best Practices), `/sitemap.xml`, `/robots.txt`, and JSON-LD structured data.
5. **Automated Tests & Coverage (4:30–5:30):** Run `npm run test:coverage` (7/7 Vitest, 93.68% coverage) and `npm run test:e2e` (6/6 Playwright).
6. **CI/CD, Vercel & Launch Checklist (5:30–6:30):** Show `.github/workflows/ci.yml`, GitHub Actions run, live Vercel URL, and `docs/LAUNCH_CHECKLIST.md`.

## Manual Recording Instructions
1. Open OBS Studio or Windows Game Bar (`Win + G`).
2. Start the production server (`npm run start`) or open the live Vercel URL.
3. Record at 1080p following the 6 steps above and save/upload the video link for submission.
