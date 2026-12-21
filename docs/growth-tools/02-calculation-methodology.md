# Calculation methodology and edge cases

Inputs are converted to finite non-negative numbers; zero denominators return “Not available” instead of Infinity/NaN. Rates are capped to 100% by the calculation layer. Calculators recalculate immediately in the browser. All methods are simplified scenario models, not forecasts or advice.

## Website cost

Published standalone anchor ₹9,999 for up to five pages; configurable indicative add-ons are listed in `src/lib/tools/website-pricing.mjs`. Add-ons are summed, then a configurable ±15% planning range is rounded to the nearest ₹1,000. Estimate timeline uses the listed 10–14 working-day baseline; expedited choices are scenario estimates only. Maintenance price is not fabricated and is shown as “to be confirmed.” This estimate intentionally excludes tax, hosting/domain/provider charges, content production, and scope not listed. The add-on allowances have not been approved as binding Nexudyam quotes.

## Digital marketing budget

Required customer target is the larger of the entered target-customer count and `ceil(desired monthly sales ÷ average order value)`. Leads = `ceil(customers ÷ lead conversion rate)`. Visits = `ceil(leads ÷ visitor-to-lead rate)`. Monthly budget = customers × entered expected customer-acquisition cost. The illustrative allocation is 50% paid search, 30% paid social, and 20% content/SEO; it is not an externally sourced benchmark. Zero average order value with a positive sales target or zero conversion rate makes dependent values unavailable.

## ROAS

- ROAS = revenue ÷ ad spend.
- Contribution after entered expenses = revenue − ad spend − product cost − additional expenses.
- ROI = contribution ÷ (ad spend + product cost + additional expenses).
- Break-even ROAS = revenue ÷ (revenue − product cost − additional expenses), when that pre-ad contribution is positive.
- Contribution margin = contribution ÷ revenue.

A zero ad spend makes ROAS unavailable; zero revenue makes contribution margin unavailable; zero total costs makes ROI unavailable.

## E-commerce profit

Expected retained revenue per placed order = selling price × (1 − return rate). Expected order contribution subtracts product, packaging, shipping, gateway, advertising, COD, marketplace commission, and other entered costs, then an allowance for unrecovered product/packaging/shipping/COD on returned orders. Net margin divides contribution by retained revenue. Break-even price grosses up the entered order costs by the kept-order share; it is unavailable at a 100% return rate. Maximum sustainable acquisition cost is the non-negative contribution before ad spend. Monthly contribution = per-order contribution × monthly orders. Return recovery, taxes, inventory/overhead, and refund/chargeback details are not modeled.

## Social engagement

Interactions = likes + comments + shares + saves. Follower rate = interactions ÷ followers × 100. Reach rate = interactions ÷ entered reach × 100. A zero or omitted denominator is unavailable. No platform data or benchmark is fetched.

## Lead target

Customers = `ceil(monthly revenue target ÷ average customer value)`. Leads = `ceil(customers ÷ lead-to-customer rate)`. Daily leads = `ceil(monthly leads ÷ 30)`. Visits = `ceil(leads ÷ visitor-to-lead rate)`. Optional ad spend = leads × cost per lead. Zero conversion rates and zero customer value return unavailable dependent results.

## Self-audits

Google Business Profile and website SEO each score 12 manual yes/no checks at equal weight, with points rounded to the nearest integer. Missing checks appear in the checklist order. These are not official Google metrics, crawls, or ranking predictions.
