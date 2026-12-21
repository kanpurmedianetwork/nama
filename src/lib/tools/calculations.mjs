import { websitePricing } from "./website-pricing.mjs";

const n = (values, key) => {
  const value = Number(values[key] ?? 0);
  return Number.isFinite(value) && value >= 0 ? value : 0;
};
const pct = (values, key) => Math.min(100, n(values, key)) / 100;
const rounded = (value) => Math.round(value * 100) / 100;
const ratio = (numerator, denominator) => denominator > 0 ? numerator / denominator : null;
const ceilRatio = (numerator, denominator) => denominator > 0 ? Math.ceil(numerator / denominator) : null;

export function calculateTool(slug, values) {
  if (slug === "website-cost-calculator") {
    const anchor = websitePricing.publishedBaseInr;
    const allowances = websitePricing.allowancesInr;
    const includesEcommerce = values.ecommerce || values.websiteType === "E-commerce store";
    const includesBooking = values.booking || values.websiteType === "Booking website";
    const selectedFeatures = [
      [Boolean(values.customDesign), "custom design"],
      [Boolean(includesEcommerce), "e-commerce functionality"],
      [Boolean(values.paymentGateway), "payment gateway"],
      [Boolean(includesBooking), "appointment booking"],
      [Boolean(values.cms), "CMS"],
      [Boolean(values.maintenance), "ongoing maintenance"],
    ].filter(([selected]) => selected).map(([, label]) => label);
    const additions = [
      [Math.max(0, n(values, "pages") - websitePricing.includedPages) * allowances.extraPage, "Pages beyond the standard five-page scope"],
      [values.customDesign ? allowances.customDesign : 0, "Custom design allowance"],
      [includesEcommerce ? allowances.ecommerce : 0, "E-commerce functionality allowance"],
      [values.paymentGateway ? allowances.paymentIntegration : 0, "Payment integration allowance"],
      [includesBooking ? allowances.booking : 0, "Booking feature allowance"],
      [values.cms ? allowances.cms : 0, "CMS setup allowance"],
      [Math.max(0, n(values, "products") - 20) * allowances.additionalProduct, "Product setup allowance above first 20"],
      [Math.max(0, n(values, "languages") - 1) * allowances.additionalLanguage, "Additional language allowance"],
      [values.timeline === "Within 1 week" ? allowances.rushWithinOneWeek : 0, "Expedited delivery allowance"],
    ];
    const subtotal = anchor + additions.reduce((sum, [amount]) => sum + amount, 0);
    const low = Math.round(subtotal * (1 - websitePricing.indicativeRangeFactor) / 1000) * 1000;
    const high = Math.round(subtotal * (1 + websitePricing.indicativeRangeFactor) / 1000) * 1000;
    return {
      metrics: [
        { label: "Indicative project range", value: `₹${low.toLocaleString("en-IN")} – ₹${high.toLocaleString("en-IN")}`, featured: true },
        { label: "Estimated delivery", value: values.timeline === "Within 1 week" ? "Expedited request; timing and feasibility to be confirmed" : "About 10–14 working days (current standard window)" },
        { label: "Recommended service", value: values.websiteType === "E-commerce store" || values.ecommerce ? "E-commerce development" : "Standalone website development" },
        { label: "Optional recurring cost", value: values.maintenance ? "Maintenance scope and fee to be confirmed" : "Maintenance not included in this estimate" },
      ],
      breakdown: [["Published standalone website anchor", anchor], ...additions.filter(([amount]) => amount > 0).map(([amount, label]) => [label, amount])],
      quoteRange: `₹${low.toLocaleString("en-IN")}–₹${high.toLocaleString("en-IN")}`,
      quoteRequirements: [String(values.businessCategory), String(values.websiteType), `${n(values, "pages")} pages`, ...selectedFeatures, `${n(values, "products")} initial products`, `${n(values, "languages")} language(s)`, `timeline: ${String(values.timeline)}`].join(", "),
    };
  }
  if (slug === "digital-marketing-budget-calculator") {
    const salesCustomers = ceilRatio(n(values, "desiredSales"), n(values, "averageOrderValue"));
    const targetCustomers = n(values, "targetCustomers");
    const customers = salesCustomers === null ? (targetCustomers || null) : Math.max(targetCustomers, salesCustomers);
    const leads = customers === null ? null : ceilRatio(customers, pct(values, "leadConversion"));
    const traffic = leads === null ? null : ceilRatio(leads, pct(values, "websiteConversion"));
    const budget = customers === null ? null : customers * n(values, "acquisitionCost");
    const fmt = (value) => value === null ? "Not available — enter a positive conversion rate" : Math.ceil(value).toLocaleString("en-IN");
    return {
      metrics: [
        { label: "Estimated monthly budget", value: budget === null ? "Not available — add an average order value or target customers" : `₹${Math.ceil(budget).toLocaleString("en-IN")}`, featured: true },
        { label: "Current monthly revenue entered", value: `₹${Math.ceil(n(values, "monthlyRevenue")).toLocaleString("en-IN")}` },
        { label: "Required leads", value: fmt(leads) },
        { label: "Required website visits", value: fmt(traffic) },
        { label: "Expected customer acquisition cost", value: `₹${n(values, "acquisitionCost").toLocaleString("en-IN")}` },
      ],
      breakdown: [["Paid search (scenario 50%)", budget === null ? null : budget * 0.5], ["Paid social (scenario 30%)", budget === null ? null : budget * 0.3], ["Content / SEO (scenario 20%)", budget === null ? null : budget * 0.2]],
    };
  }
  if (slug === "roas-calculator") {
    const spend = n(values, "adSpend");
    const revenue = n(values, "revenue");
    const product = n(values, "productCost");
    const other = n(values, "otherExpenses");
    const totalCost = spend + product + other;
    const contribution = revenue - totalCost;
    const preAdContribution = revenue - product - other;
    const roas = ratio(revenue, spend);
    const breakEven = preAdContribution > 0 ? revenue / preAdContribution : null;
    const margin = ratio(contribution, revenue);
    return {
      metrics: [
        { label: "ROAS", value: roas === null ? "Not available (no ad spend)" : `${rounded(roas).toFixed(2)}×`, featured: true },
        { label: "Net contribution", value: `₹${Math.round(contribution).toLocaleString("en-IN")}` },
        { label: "ROI", value: ratio(contribution, totalCost) === null ? "Not available (no costs)" : `${(ratio(contribution, totalCost) * 100).toFixed(1)}%` },
        { label: "Break-even ROAS", value: breakEven === null ? "Not available (no positive pre-ad contribution)" : `${rounded(breakEven).toFixed(2)}×` },
        { label: "Contribution margin", value: margin === null ? "Not available (no revenue)" : `${(margin * 100).toFixed(1)}%` },
      ],
      breakdown: [["Revenue", revenue], ["Advertising spend", -spend], ["Product cost", -product], ["Additional expenses", -other]],
      chart: [{ label: "Revenue", value: revenue }, { label: "Total costs", value: totalCost }],
    };
  }
  if (slug === "ecommerce-profit-calculator") {
    const price = n(values, "sellingPrice");
    const returns = pct(values, "returnRate");
    const product = n(values, "productCost");
    const packaging = n(values, "packaging");
    const shipping = n(values, "shipping");
    const gateway = n(values, "gatewayFee");
    const ad = n(values, "advertising");
    const cod = n(values, "cod");
    const commission = n(values, "commission");
    const other = n(values, "otherExpenses");
    const retainedRevenue = price * (1 - returns);
    const returnedOrderLoss = (product + packaging + shipping + cod) * returns;
    const expenses = product + packaging + shipping + gateway + ad + cod + commission + other + returnedOrderLoss;
    const profit = retainedRevenue - expenses;
    const recurringCosts = [product, packaging, shipping, gateway, ad, cod, commission, other].reduce((sum, cost) => sum + cost, 0);
    const breakEven = returns < 1 ? (recurringCosts + returnedOrderLoss) / (1 - returns) : null;
    return {
      metrics: [
        { label: "Estimated profit per order", value: `₹${Math.round(profit).toLocaleString("en-IN")}`, featured: true },
        { label: "Net margin", value: retainedRevenue > 0 ? `${(profit / retainedRevenue * 100).toFixed(1)}%` : "Not available (no retained revenue)" },
        { label: "Break-even selling price", value: breakEven === null ? "Not available (all orders returned)" : `₹${Math.ceil(breakEven).toLocaleString("en-IN")}` },
        { label: "Maximum sustainable acquisition cost", value: `₹${Math.max(0, Math.floor(profit + ad)).toLocaleString("en-IN")}` },
        { label: "Estimated monthly profit", value: `₹${Math.round(profit * n(values, "monthlyOrders")).toLocaleString("en-IN")}` },
      ],
      breakdown: [["Expected retained revenue", retainedRevenue], ["Product, fulfilment & entered expenses", -recurringCosts], ["Expected unrecovered return costs", -returnedOrderLoss]],
      chart: [{ label: "Expected revenue", value: retainedRevenue }, { label: "Expected costs", value: recurringCosts + returnedOrderLoss }],
    };
  }
  if (slug === "instagram-engagement-calculator") {
    const interactions = ["likes", "comments", "shares", "saves"].reduce((sum, key) => sum + n(values, key), 0);
    const byFollowers = ratio(interactions, n(values, "followers"));
    const byReach = ratio(interactions, n(values, "reach"));
    return { metrics: [
      { label: "Total interactions", value: Math.round(interactions).toLocaleString("en-IN"), featured: true },
      { label: "Engagement by followers", value: byFollowers === null ? "Not available (no followers entered)" : `${(byFollowers * 100).toFixed(2)}%` },
      { label: "Engagement by reach", value: byReach === null ? "Not available (enter reach)" : `${(byReach * 100).toFixed(2)}%` },
    ], breakdown: [["Likes", n(values, "likes")], ["Comments", n(values, "comments")], ["Shares", n(values, "shares")], ["Saves", n(values, "saves")]] };
  }
  if (slug === "lead-generation-calculator") {
    const customers = ceilRatio(n(values, "revenueTarget"), n(values, "customerValue"));
    const leads = customers === null ? null : ceilRatio(customers, pct(values, "leadConversion"));
    const traffic = leads === null ? null : ceilRatio(leads, pct(values, "websiteConversion"));
    const fmt = (value) => value === null ? "Not available — enter a positive value or conversion rate" : Math.ceil(value).toLocaleString("en-IN");
    const daily = leads === null ? null : Math.ceil(leads / 30);
    return { metrics: [
      { label: "Required monthly customers", value: fmt(customers), featured: true },
      { label: "Required monthly leads", value: fmt(leads) },
      { label: "Required daily leads (30-day month)", value: fmt(daily) },
      { label: "Required website visits", value: fmt(traffic) },
      { label: "Estimated advertising expenditure", value: leads === null || n(values, "costPerLead") <= 0 ? "Not available (enter cost per lead)" : `₹${Math.ceil(leads * n(values, "costPerLead")).toLocaleString("en-IN")}` },
    ] };
  }
  if (slug === "google-business-profile-audit" || slug === "website-seo-checker") {
    const fields = Object.keys(values).filter((key) => key.startsWith("check"));
    const completed = fields.filter((key) => values[key] === true).length;
    const score = fields.length ? Math.round(completed / fields.length * 100) : 0;
    const labels = fields.filter((key) => !values[key]).map((key) => key);
    return { metrics: [{ label: "Self-assessment score", value: `${score} / 100`, featured: true }, { label: "Items complete", value: `${completed} of ${fields.length}` }], actionKeys: labels };
  }
  return { metrics: [] };
}

export const formatRupees = (value) => {
  const roundedValue = Math.round(Number.isFinite(value) ? value : 0);
  if (roundedValue === 0) return "₹0";
  return roundedValue < 0 ? `-₹${Math.abs(roundedValue).toLocaleString("en-IN")}` : `₹${roundedValue.toLocaleString("en-IN")}`;
};
