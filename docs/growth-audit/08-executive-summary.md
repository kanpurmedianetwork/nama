# 08 — Executive summary

**Project:** Nexudyam.in  
**Audit date:** 2026-12-20  
**User-provided baseline:** 0 daily website traffic, 0 daily leads, ₹0 ad budget. This baseline was not independently measured.  
**Audit scope:** Current repository and local mobile preview. No application source edits, dependency installs, deploys, or pushes were made for this audit.

## Bottom line

The project has a solid technical starting point: Next.js 16 App Router, server-rendered/static routes, central metadata helpers, a generated sitemap/robots route, canonical www URLs, permanent redirects, structured-data helpers, and existing service/problem/industry page families. The production build passed and the local homepage is indexable with a canonical URL.

The principal obstacle to the stated goal is not a lack of page templates. It is the absence of verified acquisition/lead data, uncertain lead durability, unverified analytics tags, inconsistent offer claims, and insufficient published proof. Until a genuine lead can be durably saved, attributed, and reconciled, neither “20/day” nor the contribution of organic search can be managed credibly. Organic growth at that scale cannot be guaranteed by code; it depends on search demand, ranking, competition, content authority, conversion rate, and follow-up capacity.

## Highest-risk findings

1. **Lead-capture reliability:** the endpoint writes to a local JSON file, falls back to logging a lead record when writes fail, and still returns success. On a serverless host this is not a dependable durable CRM. This is the most important conversion defect.
2. **Trust evidence:** homepage displays “50+” businesses with an explicit source TODO and a 5.0 rating/three reviews. A draft case study contains placeholder metrics and a placeholder quote. Verify or remove; never invent proof.
3. **Offer consistency:** public ad-spend recommendations range from ₹2,000 to ₹15,000/month across pages. Align minimum, recommended spend, and agency fee.
4. **Attribution:** GTM and dataLayer event code exist, but downstream tags are not verified. Form submissions omit UTMs/first landing page; direct WhatsApp links skip contextual helper behavior.
5. **Technical data quality:** sitemap `lastModified` can fall back to current time; service price schema collapses ranges into digit strings; article JSON-LD uses human-readable dates; SearchAction points to an unverified query experience.
6. **Privacy and security reliability:** privacy policy describes several third parties not proven in app code; local fallback logs include lead PII. In-memory IP rate limits reset per instance, and the endpoint trusts the first `X-Forwarded-For` value.
7. **Mobile conversion friction:** hero CTA is visible at the tested 390×844 viewport but sits after a long hero and repeated audit prompt; the main form is much farther down the homepage. Inputs use 14px `text-sm`, below the iOS-friendly 16px recommendation.

## Evidence and verification

- **Build:** passed; 45 routes generated.
- **Lint:** failed with 12 errors and 33 warnings; no source fixes were made in audit-only scope. Details and affected rule/file categories are recorded in `07-implementation-roadmap.md`.
- **Browser:** local development homepage `/`, 390×844: TTFB 147.9 ms, FCP 260 ms, LCP 260 ms, CLS 0.00, INP unavailable. These are a single dev-mode lab observation, not a Lighthouse score, deployed measurement, or field CWV result.
- **Lighthouse:** not available without installing a dependency; not installed due the no-install constraint.
- **Search Console/production redirects/GTM container:** not externally verified. Source code alone cannot establish deployed integration or indexing state.
- **Tests:** repository has no `test` script.

## Top 10 changes

1. Durable lead storage and honest success/error states.
2. Verify/remove unsubstantiated trust numbers and keep draft case studies private.
3. Standardize ad-spend statements across pricing, service, solution, and blog pages.
4. Verify Search Console, sitemap, GTM/GA4, and conversion events end to end.
5. Preserve first-touch UTMs/landing page and add duplicate-submission protection.
6. Use service/package-specific WhatsApp messages and track every CTA path.
7. Correct structured price markup and use ISO publication/update dates.
8. Prevent draft case-study pages from rendering publicly; `noindex` alone is not access control.
9. Shorten the mobile path to one clear action and improve phone form ergonomics.
10. Improve existing page families and blog content with sourced, unique expertise before adding location pages or volume.

The supporting reports in this directory document architecture, evidence, business impact, priority, complexity, and recommended implementation for each finding. The audit was completed without deploying or pushing changes.
