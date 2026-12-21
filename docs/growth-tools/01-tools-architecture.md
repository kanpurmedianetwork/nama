# Phase 3 — Free tools architecture

## Routes

- `/tools` — searchable, category-filtered tools directory.
- `/tools/website-cost-calculator`
- `/tools/digital-marketing-budget-calculator`
- `/tools/roas-calculator`
- `/tools/ecommerce-profit-calculator`
- `/tools/instagram-engagement-calculator`
- `/tools/lead-generation-calculator`
- `/tools/google-business-profile-audit`
- `/tools/website-seo-checker`

The tool catalog in `src/lib/tools/catalog.ts` is the shared source for copy, categories, fields, FAQs, service relationships, metadata descriptions, and field defaults. `/tools/[slug]` generates static params and metadata from that catalog; the individual pages remain server-rendered around the hydrated calculator.

## Components

- `ToolLayout`: breadcrumb, structured data, introduction, methodology, example, limitations, service link, FAQs, related links.
- `ToolCalculator`: client-side input state, instant results, reset, copy, browser print, and result/message preview.
- `CalculatorInput`, `CurrencyInput`, `RangeSlider`, `ResultCard`, `BreakdownTable`, `InteractiveChart`, `WhatsAppQuoteButton`, and `RelatedTools`: reusable UI primitives in `src/components/tools/ToolCalculator.tsx`.
- `ToolFAQ`: reusable keyboard-native disclosure list.
- `ToolsDirectory`: client search and category filter; descriptive page copy remains server rendered.

## Runtime and privacy

All arithmetic runs in `src/lib/tools/calculations.mjs` in the browser. There is no API route, database, storage, paid API, registration, form gate, network lookup, or profile scraping. Clipboard and print use browser APIs only. WhatsApp is an explicit user-initiated external link; values are previewed before opening. Financial results are excluded from messages unless the visitor explicitly selects the opt-in checkbox. The website quotation CTA includes the requirements and estimate requested for that tool.

Analytics events use the existing GTM `dataLayer` helper. Payloads contain only the tool slug, page path, event, and CTA location—never entered values, copied text, calculated amounts, or WhatsApp message contents.

## SEO and links

Each page has a unique title, description, canonical URL, H1, static explanation, breadcrumb, FAQ and free software application structured data, example, methodology, service link, related tools, and sitemap entry. The top navigation, mobile menu, and footer link to `/tools`. Category filtering does not create filter URLs or duplicate indexable pages.
