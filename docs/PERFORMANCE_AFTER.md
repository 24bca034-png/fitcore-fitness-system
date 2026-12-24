# Performance Audit — AFTER (Measured)

**Test URL:** `http://127.0.0.1:3000` (Production build via `next start`)  
**Tool:** Google Lighthouse (Headless Chrome)  
**Raw Reports:** `docs/audits/after/home-mobile.json`, `docs/audits/after/home-desktop.json`

## Mobile Results

| Metric | Measured Value | Target | Status |
| --- | --- | --- | --- |
| Performance Score | **100** | >= 90 | PASS |
| Accessibility Score | **96** | >= 90 | PASS |
| Best Practices Score | **100** | >= 90 | PASS |
| SEO Score | **100** | >= 90 | PASS |
| Largest Contentful Paint (LCP) | **0.8 s** | <= 2.5 s | PASS |
| Cumulative Layout Shift (CLS) | **0** | <= 0.1 | PASS |
| First Contentful Paint (FCP) | **0.8 s** | <= 1.8 s | PASS |
| Total Blocking Time (TBT) | **40 ms** | <= 200 ms | PASS |
| Speed Index | **0.8 s** | <= 3.4 s | PASS |
| INP (Field) | Unavailable (lab run) | <= 200 ms | N/A (TBT = 40 ms) |

## Desktop Results

| Metric | Measured Value | Target | Status |
| --- | --- | --- | --- |
| Performance Score | **100** | >= 90 | PASS |
| Accessibility Score | **96** | >= 90 | PASS |
| Best Practices Score | **100** | >= 90 | PASS |
| SEO Score | **100** | >= 90 | PASS |
| Largest Contentful Paint (LCP) | **0.2 s** | <= 2.5 s | PASS |
| Cumulative Layout Shift (CLS) | **0** | <= 0.1 | PASS |
| First Contentful Paint (FCP) | **0.2 s** | <= 1.8 s | PASS |
| Total Blocking Time (TBT) | **0 ms** | <= 200 ms | PASS |
| Speed Index | **0.2 s** | <= 3.4 s | PASS |
| INP (Field) | Unavailable (lab run) | <= 200 ms | N/A (TBT = 0 ms) |
