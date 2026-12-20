# 05 — Analytics and attribution audit

**Audit date:** 2026-12-20  
**Important distinction:** “Configured in source” is not the same as “verified working.” The GTM container itself and all external analytics accounts were outside this repository audit.

## Inventory

| Capability | Source evidence | Status |
|---|---|---|
| Google Tag Manager | Container `GTM-TW7KHTGT` loaded by `src/app/layout.tsx:92-103` using `lazyOnload`. | **Configured in code; live container/tag behavior unverified.** |
| Google Analytics 4 | Privacy page claims GA4 (`src/app/privacy/page.tsx:54,89`); no direct GA4 measurement ID or `gtag` code was found. GA4 could be deployed through GTM. | **Unverified; privacy claim must be reconciled with GTM.** |
| WhatsApp clicks | `trackWhatsAppClick()` pushes `whatsapp_click` plus page path/title and optional context in `src/lib/tracking.ts:20-28`; called by shared and floating buttons/footer. | **Event code configured; tag/receipt not verified.** Direct links such as pricing cards and service CTAs bypass the helper. |
| Phone clicks | `trackPhoneClick()` pushes `phone_click` in `src/lib/tracking.ts:31-37`; Navbar/Footer callers exist. | **Event code configured; tag/receipt not verified.** |
| Successful form submission | `trackFormSubmit()` pushes `form_submit` after a successful API response in `src/components/ui/LeadForm.tsx:53-60`. | **Event code configured; API success currently may represent only a log fallback. Not a verified durable conversion.** |
| UTM capture | WhatsApp message helper reads current query parameters in `src/lib/tracking.ts:51-73`. | **Partial, page-session URL only; form payload does not include UTM values or first landing page.** |
| Google Search Console | No HTML verification meta found in source. DNS property verification is outside repository visibility. | **Not verified; cannot claim absent.** |
| Meta Pixel | No direct `fbq` implementation found. Could be configured inside GTM. | **Unverified.** |
| Duplicate-lead prevention | No request idempotency, dedupe key, or lead matching logic found in `src/app/api/leads/route.ts`. | **Not implemented in source.** |

## Findings

| Issue | Evidence and affected path | Business impact | Recommended solution | Priority | Complexity |
|---|---|---|---|---|---|
| GTM, GA4, and Meta conversion tags are not verified end-to-end. | `src/app/layout.tsx:92-103`; `src/lib/tracking.ts:20-47`; no `gtag`/`fbq` source; GTM workspace not inspected. | The team cannot reliably tell whether events arrive, which channels create leads, or whether tag failures invalidate reporting. | In GTM Preview/debug mode, verify one event for each WhatsApp/phone/form flow and confirm matching GA4 events/realtime data; document container version, consent behavior, and duplicate tags. | P1 | S |
| Form conversion event can count a false success. | `src/app/api/leads/route.ts:163-177` returns success after failed local write; `src/components/ui/LeadForm.tsx:53-60` counts any 2xx `success`. | Reports can overstate leads, conceal lost submissions, and mislead growth decisions. | Fire conversion only after durable persistence succeeds; distinguish `lead_submit_attempt`, `lead_saved`, and qualified outcome. Reconcile server events with CRM/database records. | P1 | M |
| Form UTM/landing-page attribution is omitted from the submission. | `src/components/ui/LeadForm.tsx:36-50` sends only `pagePath`, fields, and budget; `src/lib/tracking.ts:61-73` reads UTMs only for WhatsApp prefill. | Organic query/campaign and first-touch source are lost when the user submits a form or navigates before the WhatsApp click. | Capture first landing URL/path, allowed UTM fields, and referrer in a privacy-minimized server payload; retain original values through same-site navigation without relying only on current query string. | P1 | M |
| There is no duplicate lead protection. | Route appends each accepted request; `src/app/api/leads/route.ts:132-165`. | Retries or double submissions can inflate counts and create duplicate follow-up. | Add an idempotency key and/or normalized phone + time-window dedupe in durable storage, with clear rules for legitimate repeat enquiries. | P2 | M |
| Analytics disclosure does not match code evidence and the form-provider claim is not observed. | `src/app/privacy/page.tsx:74,87-94` lists GA4, Tally, Meta, and Google Maps; source form submits to `/api/leads` (`src/components/ui/LeadForm.tsx:39`) and only GTM is loaded in the layout. | Visitors may be told data is shared with services not actually active; consent and retention choices may not match real behavior. | Inspect live GTM, DNS/maps embeds, and deployed data path; update policy to actual processors, cookie categories, purposes, and retention. Add consent controls where required by the real setup. | P1 | S |
| Search Console property and sitemap submission are unverified. | No repo verification token; `src/app/robots.ts:23` points to sitemap URL. | Search impressions/indexing issues cannot be connected to page work; baseline traffic is not explainable. | Verify the property and ownership externally, submit the sitemap, and maintain an export/dashboard of impressions, clicks, indexed URLs, and CWV. | P1 | S |

## Verification protocol for a follow-up implementation

1. Use a non-production test lead and ensure PII is excluded from analytics event parameters.
2. Verify GTM Preview sees exactly one `whatsapp_click`, `phone_click`, and successful durable `lead_saved` event per action.
3. Check GA4 DebugView/Realtime and confirm attribution parameters persist from the first landing page.
4. Confirm no pixel/GA tag fires before the selected consent state if consent is required.
5. Confirm failed persistence never emits a success conversion.
