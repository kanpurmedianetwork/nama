# 01 — Project architecture audit

**Audit date:** 2026-12-20  
**Scope:** Repository/source review of the checked-out working tree. No application source was changed for this audit.

## Architecture snapshot

| Area | Finding |
|---|---|
| Framework | Next.js 16.4.6 App Router, React 19.2.4, TypeScript 5, Tailwind CSS 4. Evidence: `package.json:1-27`. |
| Rendering/routing | App Router pages are server-rendered by default; dynamic blog, solution, use-case, and case-study routes use static params. `next build` generated 45 routes, including statically rendered dynamic content. |
| Hosting | Repository is linked to a Vercel project; `next.config.ts` configures redirects, response headers, image behavior, and Turbopack. No `vercel.json` or other deployment manifest was present in the project inventory. Production behavior still requires verification against the live project. |
| Lead capture | Client-side `LeadForm` POSTs JSON to `src/app/api/leads/route.ts`; route validates/sanitizes fields and attempts to append to `data/leads.json`. There is no database, CRM, email-delivery, or durable queue dependency in `package.json`. |
| Analytics | A GTM container ID is embedded in `src/app/layout.tsx`; `src/lib/tracking.ts` pushes WhatsApp, phone, and form events to `dataLayer`. The GTM container's tags and live delivery are not visible in this repository. |
| Content | Blog, industry, solution, and case-study records are TypeScript arrays under `src/lib/`. There is no CMS package or content admin interface. |
| Checks | Scripts include `dev`, `build`, `start`, and `lint`; there is no `test` script or test framework in `package.json`. |

## Findings

| Issue | Evidence and affected path | Business impact | Recommended solution | Priority | Complexity |
|---|---|---|---|---|---|
| Lead storage is not durable for a serverless deployment, and the endpoint can report success when it only logged the record. | `src/app/api/leads/route.ts:139-173`: writes to local `data/leads.json`; failed write falls back to `console.log` and then returns success. | Enquiries may disappear across invocations/redeploys or be visible in logs; visitors see a success state despite no dependable lead record. | Replace file storage with a durable, access-controlled lead destination (database or CRM/email workflow); only acknowledge success after a durable write or a tracked delivery handoff. Add operational alerting for failed persistence. | P1 | M |
| Lead data is stored as a local JSON file with synchronous read/modify/write and a fixed cap. | `src/app/api/leads/route.ts:139-165`; `MAX_STORED_LEADS` at line 6. | Concurrent submissions can overwrite each other; deployments can lose records; older entries are dropped after the cap. | Use a transactional persistence layer with deduplication and retention policy. | P1 | M |
| Content updates require code edits and redeploys. | `src/lib/blog-data.ts`, `src/lib/solutions-data.ts`, `src/lib/use-cases-data.ts`, `src/lib/case-studies-data.ts`; `src/app/blog/page.tsx:4-5`. | Slows publishing, corrections, freshness updates, and iterative organic growth. | Adopt a low-cost managed content workflow or a lightweight Git-based editorial process with schema validation, preview, and publication gates. Preserve the existing Next.js rendering model. | P2 | M |
| No automated test command is configured. | `package.json:4-9`; no test script or test files/framework found in the project inventory. | Lead validation, redirects, metadata, and dynamic route regressions can escape checks. | Add targeted unit/integration coverage for lead validation, sitemap membership, metadata generation, redirects, and CTA tracking; add a CI test script. | P2 | M |
| Privacy/security claims describe third-party storage/analytics that are not proven by app code. | `src/app/privacy/page.tsx:74-91` names Google Analytics 4, Tally.so, Meta, and Google Maps; app source shows a GTM loader and a local API form, but no direct Tally integration. | Inaccurate privacy representations can undermine trust and create compliance exposure. | Reconcile the policy with the live GTM container, actual vendors, data flows, retention, and consent model; remove claims that are not in use. | P1 | S |

## Audit limits

No credentials or environment-variable values were read. No external service was connected, no integration was provisioned, and no deployment or push was performed. The Vercel link establishes the intended host, not the correctness of production routing, analytics tags, or data persistence.
