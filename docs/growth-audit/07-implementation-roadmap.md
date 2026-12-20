# 07 — Prioritized implementation roadmap

**Audit date:** 2026-12-20  
**Phase note:** This file is a plan only. The requested audit phase did not change application source, install packages, deploy, or push.

## Top 10 changes most likely to improve organic traffic and genuine enquiries

| Rank | Change | Evidence / affected paths | Impact and acceptance criteria | Priority | Complexity |
|---:|---|---|---|---|---|
| 1 | Replace local file/fallback lead handling with durable persistence and truthful success states. | `src/app/api/leads/route.ts:139-177`; `src/components/ui/LeadForm.tsx:53-69`. | Every accepted lead is stored once in a durable system; failures surface as failures; operational alert and retention policy exist; a test lead can be reconciled end to end. | P1 | M |
| 2 | Remove or verify all unsupported trust claims and publish real proof only with consent. | `src/app/page.tsx:119-152`; `src/lib/constants.ts`; `src/lib/case-studies-data.ts`; home proof section. | 50+ claim has a source or is removed; rating is linked to the correct listing/current value; case study contains dated, attributable metrics and permission or remains unavailable. | P1 | S/M |
| 3 | Standardize ad-spend language, clearly separating management fee from platform spend. | `src/app/services/page.tsx:56,144`; `src/app/services/meta-google-ads/page.tsx:23,90`; `src/app/pricing/page.tsx:23`; `src/lib/solutions-data.ts:95`; `src/lib/blog-data.ts:153`. | One approved minimum and recommended range; consistent wording across FAQ, sales pages, blog, and calculator; representative regression test. | P1 | S |
| 4 | Verify and complete Search Console, sitemap, GTM/GA4 and event instrumentation. | `src/app/robots.ts:23`; `src/app/sitemap.ts`; `src/app/layout.tsx:92-103`; `src/lib/tracking.ts`. | Search Console property verified; sitemap submitted; GTM Preview sees one event each for CTA/phone/durable form success; GA4 events and consent behavior confirmed. | P1 | S/M |
| 5 | Capture first-touch UTM and landing page on form submissions and deduplicate retries. | `src/components/ui/LeadForm.tsx:36-50`; `src/lib/tracking.ts:61-73`; API route. | A test click with UTMs results in one lead record with approved attribution fields; no personal data is sent to analytics; retry behavior is idempotent. | P1 | M |
| 6 | Make WhatsApp handoff service/package specific and consistently tracked. | `src/components/ui/PricingCard.tsx:49-61`; direct anchors in service pages; `customMessage` in `src/components/ui/WhatsAppButton.tsx`. | Each package/service pre-fills a clear enquiry; clicks emit one event with page and offer context; all WhatsApp links use shared logic. | P1 | S |
| 7 | Repair structured data and article metadata dates. | `src/lib/schema.tsx:52-53,161-165`; `src/app/blog/[slug]/page.tsx:85-86`; `src/lib/blog-data.ts`. | No fake SearchAction; ranges are not collapsed to invalid prices; published/modified dates are ISO 8601; representative URLs validate with no critical schema errors. | P1/P2 | S |
| 8 | Keep draft case studies inaccessible as public pages until approved. | `src/lib/case-studies-data.ts`; `src/app/case-studies/[slug]/page.tsx:26-42`; sitemap filter. | Draft slugs return 404 or require authenticated preview; no placeholder metrics, quote, author, or Article schema is visible publicly. | P1 | S |
| 9 | Simplify the mobile first-screen and reduce form friction while preserving proof. | `src/app/page.tsx:66-155,160-676`; `src/components/ui/LeadForm.tsx:104-205`. | At 390×844 the primary action and clear value proposition remain visible; one primary CTA is dominant; form inputs are ≥16px and phone autocomplete/format guidance works. Validate via controlled analytics experiment. | P2 | M |
| 10 | Improve organic content quality and publishing cadence on existing route families. | `src/lib/blog-data.ts`; `/services/*`, `/solutions/[slug]`, `/use-cases/[slug]`. | Articles have source citations and expert review; numeric claims are sourced/removed; each page offers unique information and helpful internal links; no city-page duplication. | P1 | M |

## Phased delivery

### Phase A — Trust and lead reliability

1. Establish verified policy for data destinations, retention, consent, and response SLA.
2. Choose durable lead storage/CRM handoff and implement reliable errors/idempotency.
3. Verify/revise public trust numbers and ensure draft proof is not publicly reachable.

**Exit gate:** A consented test enquiry persists once, appears in the team's lead destination, and can be traced to source without PII in analytics.

### Phase B — Measurement and technical SEO

1. Verify Search Console ownership, sitemap status, canonical host, HTTPS redirects, and index coverage on production.
2. Validate GTM/GA4 events; fix event duplication/missing direct-link paths and UTM capture.
3. Correct sitemap dates, schema prices/SearchAction, and Article date serialization; run a representative link/schema crawl.

**Exit gate:** Measurements reconcile with test records; no critical structured data or indexing defects remain on key page templates.

### Phase C — Conversion experiments

1. Standardize package/ad-spend language.
2. Add service/package-specific WhatsApp messages and improve mobile form ergonomics.
3. Test a compact first-screen path and CTA/form placement using enough real sessions to avoid decisions from noise.

**Exit gate:** Track qualified enquiries per landing page and compare against an established baseline; do not select a winner on clicks alone.

### Phase D — Organic acquisition

1. Strengthen existing service, solution, and use-case pages with unique evidence and helpfulness.
2. Build one useful calculator/checker with transparent assumptions and no forced lead capture.
3. Use a publishing workflow for sourced articles and refresh pages from Search Console query data.

**Exit gate:** Qualified organic enquiries, not page count or raw sessions, are measured consistently.

## Checks already run

- `npm run build`: passed; Next.js 16.4.6 generated 45 route entries.
- `npm run lint`: failed with 12 errors and 33 warnings. Errors observed in privacy/terms JSX escaping, `CountUp` and `Navbar` set-state-in-effect rules, and `any` types in JSON-LD/schema files. Warnings include unused imports/variables in several pages/components. The audit did not fix them because source-code changes were out of scope.
- `npm test`: not run; no `test` script exists in `package.json`.
- Lighthouse: not run; no installed Lighthouse package/script, and installing dependencies was prohibited.
- Browser vitals: local dev homepage at 390×844 only. TTFB 147.9 ms, FCP 260 ms, LCP 260 ms, CLS 0.00, INP unavailable. Not production/field measurements.

## Effort definitions

S = small, localized change; M = multiple files or an integration/data model; L = a new protected system or external integration. Complexity is relative to this repository and does not include waiting on vendor accounts or approval.
