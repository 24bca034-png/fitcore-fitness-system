# Structured Data (Schema.org JSON-LD)

## Implemented Schemas

1. **Organization** (`src/app/layout.tsx`): Business name, URL, logo, description, telephone, email.
2. **WebSite** (`src/app/layout.tsx`): Site name and canonical URL.
3. **HealthClub** (`src/app/page.tsx` & `src/app/locations/page.tsx`): Studio name, address, telephone, opening hours.
4. **BreadcrumbList** (`about`, `programs`, `yoga`, `trainers`, `membership`, `schedule`, `locations`, `contact`): Hierarchical navigation breadcrumbs.

## Validation

- Verified via Playwright E2E test (`tests/e2e/critical-paths.spec.ts`) that `<script type="application/ld+json">` tags are rendered and parseable on the homepage.
- No fake reviews, ratings, or misleading claims are included in any JSON-LD block.
