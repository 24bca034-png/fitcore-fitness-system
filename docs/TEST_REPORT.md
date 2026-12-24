# Automated Test & Coverage Report

## Unit & Component Tests (Vitest)

- **Command:** `npm run test:coverage`
- **Test File:** `src/test/unit.test.tsx`
- **Result:** **7 / 7 passed**

### Coverage Summary

- **Statements:** 93.68% (89/95)
- **Branches:** 95.65% (66/69)
- **Functions:** 89.28% (25/28)
- **Lines:** 94.56% (87/92)
- **Reports Generated:** `coverage/index.html` (HTML) and `coverage/lcov.info` (LCOV)

## End-to-End Tests (Playwright)

- **Command:** `npm run test:e2e`
- **Test File:** `tests/e2e/critical-paths.spec.ts`
- **Result:** **6 / 6 passed** (7.8s)
- **Covered Critical Paths:**
  1. Homepage load, SEO title, H1, and Schema.org JSON-LD presence
  2. Desktop navigation & mobile hamburger menu
  3. Yoga classes, membership plans, and schedule category filters
  4. Contact form validation (required fields, email, phone) & demo submission
  5. Dark mode toggle & `localStorage` persistence across reload
  6. `sitemap.xml`, `robots.txt`, and custom 404 page
