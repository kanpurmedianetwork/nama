# 06 — Organic growth opportunities

**Audit date:** 2026-12-20  
**Baseline:** User-provided current state is 0 daily traffic, 0 daily leads, ₹0 advertising budget. These figures were not independently measured. The target of 20 genuine enquiries/day is an aspiration, not a result that code alone can guarantee.

## Opportunity assessment

| Opportunity | Current state / feasibility | Recommendation, data needs, and risk | Priority | Complexity |
|---|---|---|---|---|
| Website cost calculator | No calculator route/component found; pricing and cost-related content already exists (`src/app/pricing/page.tsx`, `src/lib/blog-data.ts`). Can be built without a paid API. | Build an interactive estimate based on explicit scope inputs and the published packages; show assumptions, “estimate only,” and separate ad spend from agency fees. Use a relevant CTA, not forced contact gating. | P2 | M |
| Free website SEO audit | No audit tool found; lead form markets a free “5-point lead audit” but does not generate a technical report (`src/components/ui/LeadForm.tsx`). | Start with an honest checklist/report for user-entered URL, accessible checks, and clear limitations. A real technical crawl requires safe URL validation, SSRF defenses, bounded fetches, privacy disclosures, and possibly external PageSpeed API quota. Avoid claiming Google ranking results from a surface scan. | P1 | M/L |
| Marketing ROI calculator | No calculator found. Pure formulas are feasible without paid services. | Provide editable user assumptions (lead volume, close rate, gross margin, average order value, spend), show ranges and break-even point, and label output as scenario modeling—not expected results. | P2 | M |
| Advertising budget calculator | No calculator found; current site has conflicting spend claims across pages. | First resolve the single approved minimum/recommended budget; then let users model daily/monthly spend by channel and conversion assumptions. Do not use the tool to make unsupported performance promises. | P1 | S/M |
| Website performance checker | No route found; local lab measurement was possible with browser tooling, but not a public checker. | A lightweight checklist or PageSpeed Insights integration can collect URL and return measured metrics. If using a public URL scanner, restrict protocols/hosts, block private/reserved IP ranges, set timeouts/response limits, and avoid fetching user-supplied arbitrary URLs without SSRF controls. | P2 | M/L |
| Social media audit | No self-service audit found; current industry/use-case content exists. | Prefer a transparent self-assessment checklist or user-submitted public profile handle with consent. Do not scrape private data or promise platform insights without official APIs/permissions. | P3 | M |
| Industry-specific landing pages | Already implemented: 8 `/use-cases/[slug]` records and 6 `/solutions/[slug]` records, with static generation and internal links. | Improve the existing high-intent pages with original, verified guidance and real industry proof. Avoid generating near-identical variants. | P1 | M |
| Location-specific landing pages | No broad location matrix found; site positions services across India and company contact gives Kanpur. | Only create location pages for areas actually served and supported by distinct operational facts, local proof, and unique customer needs. Do not mass-produce city×service pages or imply offices/service coverage without evidence. | P2 | M |
| SEO-friendly blog infrastructure | Blog list and six static articles exist; content is stored in `src/lib/blog-data.ts` and rendered via static params. | Architecture is crawlable, but publishing is code/deploy dependent. Improve editorial quality, author sources, source citations, freshness and internal links first; introduce a CMS workflow only if recurring publishing volume justifies it. | P1 | M |
| Lead management dashboard | No dashboard, auth, or database package found. | Feasible only after durable lead persistence, privacy/retention decisions, and server-side authorization. Do not expose the flat-file store or build a client-only admin. | P1 | L |

## Content opportunity and policy

Current route coverage already includes core services, problem-led solutions, and industry use cases. The growth gap is not “more pages at any cost”; it is verified topical depth, measurable helpfulness, internal discovery, and evidence. Blog content contains unsupported numeric/market claims (e.g. 90%, 42%, and 50% click-share claims in `src/lib/blog-data.ts`) and should be sourced or removed/qualified. A draft case study has placeholder metrics and a placeholder quote in `src/lib/case-studies-data.ts`; it must not become public proof until client evidence and permission exist.

## Practical organic path toward the goal

1. Verify crawl/indexation and query demand in Search Console.
2. Stabilize lead persistence and channel attribution so “genuine enquiry” is measurable.
3. Prioritize a handful of high-intent service/use-case pages; improve unique experience, pricing consistency, proof, FAQs, and CTA relevance.
4. Publish useful, sourced articles that answer specific Indian MSME questions and link to relevant service pages.
5. Use calculators/checkers as helpful tools with transparent assumptions and optional, consent-based contact follow-up.
6. Review impressions, qualified organic enquiries, and conversion rate by landing page each month; adjust the target based on actual search demand and capacity.
