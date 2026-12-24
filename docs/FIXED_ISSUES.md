# Fixed Issues List

| Issue ID | Description | Affected Page / File | Severity | Root Cause | Applied Solution | Modified Files | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FIX-01 | `react-hooks/set-state-in-effect` ESLint error | `ThemeProvider.tsx` | High | Calling `setThemeState` synchronously inside `useEffect` | Replaced with lazy `useState(getInitialTheme)` initializer and DOM-only `useEffect` | `src/components/ThemeProvider.tsx` | `npm run lint` passed (0 errors) |
| FIX-02 | Potential theme flash (FOUC) on initial load | `layout.tsx` | Medium | Client-side hydration occurs after initial HTML paint | Added inline blocking `<script>` in `<head>` to apply `.dark` before first paint | `src/app/layout.tsx` | Playwright dark mode persistence test passed |
| FIX-03 | Missing AVIF/WebP image formats & security headers | `next.config.ts` | Medium | Default Next.js config lacked `images.formats` and security headers | Configured `images.formats: ["image/avif", "image/webp"]` and `headers()` | `next.config.ts` | `npm run build` & Lighthouse Best Practices = 100 |
| FIX-04 | Tailwind CSS utility classes not generated in production bundle | `next.config.ts` (all pages) | Critical | `turbopack.rules` for `*.css` (`@tailwindcss/turbopack`) was omitted when updating `next.config.ts` | Restored `turbopack.rules` with `@tailwindcss/turbopack`, cleared `.next`, and rebuilt | `next.config.ts` | Playwright computed styles (`nav: flex`, `h1: 48px`, `mobileBtn: none` on desktop / `flex` on mobile) & screenshots verified |
