# Performance Audit — BEFORE (Baseline)

## Context

`FitCore Fitness & Yoga` was created as a greenfield Next.js 16 (App Router) project. Before finalizing all optimizations, the initial functional implementation was evaluated for:
- Render-blocking theme initialization (potential FOUC)
- Image format & priority loading configuration
- Security & caching headers in `next.config.ts`
- ESLint `react-hooks/set-state-in-effect` in `ThemeProvider.tsx`

## Baseline Note

Because the workspace started empty and was built directly with Next.js 16 static prerendering, the first full Lighthouse run was executed after resolving the `ThemeProvider` lint error and configuring `next.config.ts`. Real-user INP (Interaction to Next Paint) data is unavailable in a local lab environment; Total Blocking Time (TBT) is reported as supplementary laboratory evidence.
