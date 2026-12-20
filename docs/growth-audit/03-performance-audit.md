# 03 — Performance audit

**Audit date:** 2026-12-20  
**Measurement:** Local Next.js development preview, homepage `/`, mobile viewport 390 × 844 CSS px. Browser Web Vitals instrumentation; this is a lab observation, not field CrUX data or a production score.

## Measured results

| Metric | Observed | Interpretation |
|---|---:|---|
| TTFB | 147.9 ms | Local development-server observation only. |
| FCP | 260 ms | Local development-server observation only. |
| LCP | 260 ms (reported element: paragraph) | Local development-server observation only; not a production CWV result. |
| CLS | 0.00 | No shifts were recorded in this single run. |
| INP | Not available (`null`) | No qualifying interaction was measured; do not report as passing. |
| Lighthouse | Not run | No Lighthouse package/script was present; installing a dependency was prohibited by scope. |

The build completed successfully, but that does not establish field performance. No deployed mobile/desktop trace, production bundle-size report, network waterfall, or field data was available.

## Findings

| Issue | Evidence and affected path | Business impact | Recommended solution | Priority | Complexity |
|---|---|---|---|---|---|
| Current vitals are development-only and insufficient to judge real Core Web Vitals. | Local preview measurement above; route `http://localhost:3000/`, 390×844; `agent-browser vitals` returned no INP. | Optimizing against dev metrics can prioritize the wrong work and cannot demonstrate Google CWV status. | Measure deployed production with Lighthouse/mobile throttling and Search Console/CrUX field data. Test representative service, article, and form routes; collect INP after meaningful interactions. | P1 | S |
| Homepage has a large content surface and multiple interactive sections before the final lead form. | `src/app/page.tsx:160-676` includes problem grid, use cases, interactive showcase, services, proof, pricing, FAQ, and lead form. | Mobile users who do not choose the hero WhatsApp CTA may face substantial scroll friction before the embedded form. | Preserve useful content but prioritize a compact service/value/lead path; use analytics to test shortened section order and a persistent, accessible form CTA. | P2 | M |
| Interactive home showcase hydrates client-side and can render video assets when the reel tab is selected. | `src/components/ui/UseCaseShowcase.tsx` is a client component; `src/components/ui/UseCaseMockup.tsx:99-110` renders `<video>` with poster/controls but no explicit preload policy. | Extra JS and media transfer can affect mobile data use and responsiveness if the video path is activated or eagerly inspected by the browser. | Confirm request behavior in a production network trace; use explicit lazy/none preload until user intent, optimize poster/video encodes, and keep static content useful without hydration. | P2 | M |
| Several client-side motion components are used on the homepage, while the build still emits static HTML. | `src/components/reactbits/RotatingText.tsx`, `CountUp.tsx`, `Marquee.tsx`, `src/components/ui/Accordion.tsx`; `src/app/page.tsx` imports the interactive sections. | Hydration and animation work can increase main-thread cost on low-end phones; the production effect is not yet measured. | Measure mobile JS transfer/long tasks first; remove only decorative or duplicative animations that appear in traces, and honor reduced-motion preferences. | P2 | M |
| Three font families are configured via `next/font`. | `src/app/layout.tsx:2-25,85` loads Syne, DM Sans, and JetBrains Mono. | Multiple font files/weights can add bytes or font work if weights/styles are not needed. | Inspect generated font assets and actual computed usage; retain only necessary families/weights and verify font display/fallback behavior. | P2 | S |
| GTM adds a third-party script even though it is loaded with `lazyOnload`. | `src/app/layout.tsx:87-103`. | Tag payload and downstream analytics/marketing scripts can affect mobile performance; exact container payload is not visible in the repository. | Audit the GTM workspace for duplicate/unused tags, consent behavior, and load impact; keep only events needed for decisions. Measure before/after on production. | P2 | M |
| Largest image/video byte sizes and image loading priority were not measured across all routes. | Public assets include hero/OG/service images and eight reel MP4/poster pairs; service pages use `next/image` (example `src/app/services/website-development/page.tsx`). | Large media can dominate mobile LCP or bandwidth on pages not measured. | Run a production network audit, record bytes and LCP element per template, resize/compress source assets, serve responsive formats, and avoid prioritizing below-the-fold media. | P2 | M |

## Mobile observation

At 390×844 the homepage's main WhatsApp CTA is visible at the lower edge of the first viewport, after a long, seven-line hero heading, summary copy, and an additional inline audit link. The viewport is usable, but the primary CTA competes with repeated audit messaging. The contact inputs use `text-sm` classes in `src/components/ui/LeadForm.tsx`, which resolve to 14px in the current Tailwind scale; set form inputs to at least 16px to avoid iOS Safari focus zoom and make touch entry easier.

## Build/check status

`npm run build` passed and rendered 45 routes. Lighthouse was not run; no new dependency was installed. `npm run lint` failed with 12 errors and 33 warnings (details in `07-implementation-roadmap.md`).
