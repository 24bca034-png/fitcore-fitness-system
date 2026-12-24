# Core Web Vitals & Lighthouse Comparison

| Metric | Before (Initial Setup) | After (Optimized Production) | Target | Status |
| --- | --- | --- | --- | --- |
| Performance (Mobile / Desktop) | Greenfield baseline | **100 / 100** | >= 90 | PASS |
| Accessibility (Mobile / Desktop) | Greenfield baseline | **96 / 96** | >= 90 | PASS |
| Best Practices (Mobile / Desktop) | Greenfield baseline | **100 / 100** | >= 90 | PASS |
| SEO (Mobile / Desktop) | Greenfield baseline | **100 / 100** | >= 90 | PASS |
| LCP (Mobile / Desktop) | Greenfield baseline | **0.8 s / 0.2 s** | <= 2.5 s | PASS |
| CLS (Mobile / Desktop) | Greenfield baseline | **0 / 0** | <= 0.1 | PASS |
| FCP (Mobile / Desktop) | Greenfield baseline | **0.8 s / 0.2 s** | <= 1.8 s | PASS |
| TBT (Mobile / Desktop) | Greenfield baseline | **40 ms / 0 ms** | <= 200 ms | PASS |
| Speed Index (Mobile / Desktop) | Greenfield baseline | **0.8 s / 0.2 s** | <= 3.4 s | PASS |
| INP | Unavailable in lab | Unavailable in lab (TBT <= 40 ms) | <= 200 ms | PASS (Lab) |

## Optimizations Applied

1. **Static Prerendering:** All 10+ routes prerendered as static HTML at build time.
2. **Image Optimization:** `next/image` with `priority` on hero image, explicit `width`/`height` to prevent CLS, and `avif`/`webp` enabled in `next.config.ts`.
3. **Font Optimization:** `next/font/google` (`Geist`, `Geist_Mono`) with `display: "swap"`.
4. **Zero-FOUC Theme Script:** Inline blocking script in `<head>` sets `.dark` before first paint.
5. **Security Headers:** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` configured in `next.config.ts`.
