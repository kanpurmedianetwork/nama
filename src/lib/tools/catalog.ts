export type ToolField = {
  key: string;
  label: string;
  kind: "number" | "currency" | "select" | "toggle";
  defaultValue: number | string | boolean;
  min?: number;
  max?: number;
  step?: number;
  options?: string[];
  hint?: string;
};

export type ToolDefinition = {
  slug: string;
  title: string;
  cardTitle: string;
  description: string;
  category: string;
  icon: string;
  cta: string;
  serviceHref: string;
  intro: string;
  example: string;
  methodology: string;
  fields: ToolField[];
  faqs: { question: string; answer: string }[];
};

const faq = (topic: string) => [
  { question: `How should I use this ${topic.toLowerCase()} tool?`, answer: "Enter your own figures and assumptions. The result updates in your browser and is a planning estimate, not a promise or professional advice." },
  { question: "Are my inputs stored or sent to Nexudyam?", answer: "No. Calculations run in your browser and are not submitted to a server. Nothing is shared with Nexudyam unless you choose to open WhatsApp and send the prefilled message yourself." },
];

export const tools: ToolDefinition[] = [
  {
    slug: "website-cost-calculator", title: "Website Cost Calculator India", cardTitle: "Website Cost Calculator", category: "Website Development", icon: "⌘", cta: "Get My Exact Website Quotation", serviceHref: "/services/website-development",
    description: "Estimate a website project range from your pages, features, content, and delivery needs. See the assumptions before requesting a quote.",
    intro: "Planning a business website in India? Build a transparent, indicative scope estimate from the requirements that change project effort. Nexudyam currently lists standalone website development from ₹9,999 and a standard 5-page build; this calculator uses that published anchor and clearly marked planning allowances for optional scope.",
    example: "A straightforward five-page business site starts from the currently published ₹9,999 standalone anchor. Additional pages, commerce, integrations, languages, custom design, and expedited delivery can change scope; the team confirms the final quotation after reviewing requirements.",
    methodology: "The estimate combines the published ₹9,999 standalone website anchor with configurable indicative allowances for scope additions. Optional service fees, domain, hosting, payment-provider charges, content production, and taxes are not represented as confirmed prices. Allowances are planning assumptions, not approved offers; treat the range as non-binding until Nexudyam confirms it.",
    fields: [
      { key: "businessCategory", label: "Business category", kind: "select", defaultValue: "Professional services", options: ["Professional services", "Retail", "Healthcare", "Education", "Food & hospitality", "Other"] },
      { key: "websiteType", label: "Website type", kind: "select", defaultValue: "Business website", options: ["Landing page", "Business website", "E-commerce store", "Booking website"] },
      { key: "pages", label: "Number of pages", kind: "number", defaultValue: 5, min: 1, max: 100, step: 1 },
      { key: "customDesign", label: "Custom design direction", kind: "toggle", defaultValue: false },
      { key: "ecommerce", label: "E-commerce functionality", kind: "toggle", defaultValue: false },
      { key: "paymentGateway", label: "Payment gateway setup", kind: "toggle", defaultValue: false },
      { key: "booking", label: "Appointment booking", kind: "toggle", defaultValue: false },
      { key: "cms", label: "Editable CMS", kind: "toggle", defaultValue: false },
      { key: "products", label: "Initial products (if applicable)", kind: "number", defaultValue: 20, min: 0, max: 10000, step: 1 },
      { key: "languages", label: "Number of languages", kind: "number", defaultValue: 1, min: 1, max: 20, step: 1 },
      { key: "maintenance", label: "Ongoing maintenance", kind: "toggle", defaultValue: false },
      { key: "timeline", label: "Preferred delivery", kind: "select", defaultValue: "Flexible", options: ["Flexible", "Within 2 weeks", "Within 1 week"] },
    ], faqs: faq("website cost calculator"),
  },
  {
    slug: "digital-marketing-budget-calculator", title: "Digital Marketing Budget Calculator", cardTitle: "Marketing Budget Planner", category: "Digital Marketing", icon: "↗", cta: "Get My Personalised Marketing Strategy", serviceHref: "/services/meta-google-ads",
    description: "Model a monthly marketing budget from your sales goal, average order value, conversion assumptions, and expected acquisition cost.",
    intro: "Estimate the lead volume, website visits, and paid budget that your sales target could require. Adjust conversion and acquisition assumptions to compare scenarios; this is a planning model, not a forecast.",
    example: "If a business aims for 20 sales at ₹5,000 average order value and assumes a 2% visitor-to-lead rate plus a 5% lead-to-sale rate, the model needs about 400 leads and 20,000 visits. Actual results vary by offer, market, and measurement quality.",
    methodology: "Required sales are derived from desired monthly sales value divided by average order value. Required leads equal customers divided by lead-to-customer conversion; traffic equals leads divided by website conversion. Paid budget equals required leads multiplied by expected cost per lead/acquisition assumption. Channel mix is an editable scenario split, not a recommendation based on live benchmark data.",
    fields: [
      { key: "industry", label: "Industry", kind: "select", defaultValue: "Professional services", options: ["Professional services", "Retail & e-commerce", "Healthcare", "Education", "Food & hospitality", "Other"] },
      { key: "monthlyRevenue", label: "Current monthly revenue (₹)", kind: "currency", defaultValue: 300000, min: 0, max: 1000000000, step: 1000 },
      { key: "targetCustomers", label: "Target customers per month", kind: "number", defaultValue: 20, min: 0, max: 1000000, step: 1 },
      { key: "averageOrderValue", label: "Average order value (₹)", kind: "currency", defaultValue: 5000, min: 0, max: 10000000, step: 100 },
      { key: "desiredSales", label: "Desired monthly sales value (₹)", kind: "currency", defaultValue: 100000, min: 0, max: 1000000000, step: 1000 },
      { key: "leadConversion", label: "Lead-to-customer conversion (%)", kind: "number", defaultValue: 5, min: 0, max: 100, step: 0.1 },
      { key: "websiteConversion", label: "Website visitor-to-lead conversion (%)", kind: "number", defaultValue: 2, min: 0, max: 100, step: 0.1 },
      { key: "acquisitionCost", label: "Expected customer acquisition cost (₹)", kind: "currency", defaultValue: 2500, min: 0, max: 1000000, step: 50 },
    ], faqs: faq("marketing budget calculator"),
  },
  {
    slug: "roas-calculator", title: "ROAS Calculator for Ads", cardTitle: "ROAS & ROI Calculator", category: "Advertising", icon: "◎", cta: "Improve My Advertising Performance", serviceHref: "/services/meta-google-ads",
    description: "Calculate return on ad spend, contribution after entered costs, ROI, break-even ROAS, and contribution margin.",
    intro: "Check what your advertising revenue means after the costs you enter. ROAS alone does not show profitability, so this calculator also includes product cost and other expenses in contribution and ROI calculations.",
    example: "An ad campaign that spends ₹20,000 and generates ₹80,000 in revenue has 4× ROAS. If product and additional expenses are ₹45,000, the estimated contribution after all entered costs is ₹15,000.",
    methodology: "ROAS = revenue ÷ ad spend. Net contribution = revenue − ad spend − product cost − additional expenses. ROI = net contribution ÷ total entered costs (ad spend + product cost + other expenses). Break-even ROAS = revenue ÷ (revenue − product cost − additional expenses), when pre-ad contribution is positive. Contribution margin = net contribution ÷ revenue.",
    fields: [
      { key: "adSpend", label: "Advertising spend (₹)", kind: "currency", defaultValue: 20000, min: 0, max: 1000000000, step: 500 },
      { key: "revenue", label: "Revenue generated (₹)", kind: "currency", defaultValue: 80000, min: 0, max: 1000000000, step: 500 },
      { key: "productCost", label: "Product / delivery cost (₹)", kind: "currency", defaultValue: 35000, min: 0, max: 1000000000, step: 500 },
      { key: "otherExpenses", label: "Additional expenses (₹)", kind: "currency", defaultValue: 10000, min: 0, max: 1000000000, step: 500 },
    ], faqs: faq("ROAS calculator"),
  },
  {
    slug: "ecommerce-profit-calculator", title: "E-commerce Profit Calculator India", cardTitle: "E-commerce Profit Calculator", category: "E-commerce", icon: "₹", cta: "Grow My E-commerce Business", serviceHref: "/ecom-websites",
    description: "Estimate per-order contribution, net margin, break-even selling price, sustainable acquisition cost, and monthly profit after entered costs.",
    intro: "Map the costs that sit between an online order and its contribution. Include fulfilment, gateway, advertising, COD, returns, marketplace fees, and monthly order volume to compare scenarios.",
    example: "For a ₹1,000 item, enter your actual product, packaging, shipping, gateway, and promotion costs. The return-rate adjustment assumes returned orders do not retain sales revenue and that the entered fulfilment-related costs may still be incurred.",
    methodology: "Expected revenue per placed order = selling price × (1 − return rate). Expected profit subtracts product, packaging, shipping, gateway, ad, COD, commission, and other entered expenses, then subtracts expected unrecovered product/packaging/shipping/COD costs on returned orders. This simplified model does not include taxes, exchange/return recovery, inventory overhead, or refunds beyond the stated assumption. Monthly profit = expected per-order profit × monthly orders.",
    fields: [
      { key: "sellingPrice", label: "Product selling price (₹)", kind: "currency", defaultValue: 1500, min: 0, max: 10000000, step: 50 },
      { key: "productCost", label: "Product cost (₹)", kind: "currency", defaultValue: 500, min: 0, max: 10000000, step: 50 },
      { key: "packaging", label: "Packaging cost (₹)", kind: "currency", defaultValue: 40, min: 0, max: 1000000, step: 10 },
      { key: "shipping", label: "Shipping charges (₹)", kind: "currency", defaultValue: 80, min: 0, max: 1000000, step: 10 },
      { key: "gatewayFee", label: "Payment gateway fee (₹)", kind: "currency", defaultValue: 30, min: 0, max: 1000000, step: 5 },
      { key: "advertising", label: "Advertising cost per order (₹)", kind: "currency", defaultValue: 150, min: 0, max: 1000000, step: 10 },
      { key: "returnRate", label: "Return rate (%)", kind: "number", defaultValue: 10, min: 0, max: 100, step: 0.5 },
      { key: "cod", label: "COD charges per order (₹)", kind: "currency", defaultValue: 25, min: 0, max: 1000000, step: 5 },
      { key: "commission", label: "Marketplace commission (₹)", kind: "currency", defaultValue: 0, min: 0, max: 1000000, step: 10 },
      { key: "otherExpenses", label: "Other expenses per order (₹)", kind: "currency", defaultValue: 0, min: 0, max: 1000000, step: 10 },
      { key: "monthlyOrders", label: "Orders per month", kind: "number", defaultValue: 100, min: 0, max: 1000000, step: 1 },
    ], faqs: faq("e-commerce profit calculator"),
  },
  {
    slug: "instagram-engagement-calculator", title: "Instagram Engagement Rate Calculator", cardTitle: "Social Engagement Calculator", category: "Social Media", icon: "#", cta: "Get My Free Social Media Audit", serviceHref: "/services/social-media-marketing",
    description: "Calculate engagement by followers and reach from metrics you enter manually. No profile scraping and no invented benchmarks.",
    intro: "Enter a post’s visible interaction counts and your account’s follower count to calculate engagement rates. Add reach for a reach-based rate; the tool does not connect to or scrape Instagram.",
    example: "With 2,000 followers and 100 combined likes, comments, shares, and saves, engagement by followers is 5%. If reach is 1,000, engagement by reach is 10%.",
    methodology: "Total interactions = likes + comments + shares + saves. Engagement rate by followers = interactions ÷ followers × 100. When a positive reach value is provided, engagement rate by reach = interactions ÷ reach × 100. These are arithmetic ratios only, not industry benchmarks or an evaluation of account quality.",
    fields: [
      { key: "followers", label: "Followers", kind: "number", defaultValue: 2000, min: 0, max: 1000000000, step: 1 },
      { key: "likes", label: "Average likes", kind: "number", defaultValue: 80, min: 0, max: 1000000000, step: 1 },
      { key: "comments", label: "Average comments", kind: "number", defaultValue: 10, min: 0, max: 1000000000, step: 1 },
      { key: "shares", label: "Average shares", kind: "number", defaultValue: 5, min: 0, max: 1000000000, step: 1 },
      { key: "saves", label: "Average saves", kind: "number", defaultValue: 15, min: 0, max: 1000000000, step: 1 },
      { key: "reach", label: "Reach (optional)", kind: "number", defaultValue: 0, min: 0, max: 1000000000, step: 1 },
    ], faqs: faq("engagement calculator"),
  },
  {
    slug: "lead-generation-calculator", title: "Business Lead Generation Calculator", cardTitle: "Lead Target Calculator", category: "Business Growth", icon: "↗", cta: "Build My Lead Generation Strategy", serviceHref: "/services/meta-google-ads",
    description: "Translate a monthly revenue target into customer, lead, daily lead, website traffic, and optional media spend targets.",
    intro: "Work backwards from a monthly revenue goal to the customer, lead, and website traffic volume implied by your conversion assumptions. Enter an optional cost per lead to model advertising expenditure.",
    example: "A ₹200,000 revenue target with an average customer value of ₹10,000 implies 20 customers. At a 10% lead-to-customer rate, that is 200 leads per month; at a 2% website conversion rate, around 10,000 visits.",
    methodology: "Customers = monthly revenue target ÷ average customer value, rounded up to a whole customer. Leads = customers ÷ lead-to-customer conversion rate, rounded up. Daily leads = monthly leads ÷ 30. Website traffic = leads ÷ website conversion rate, rounded up. Optional ad spend = leads × entered cost per lead. Zero conversion or value inputs are shown as unavailable rather than infinite.",
    fields: [
      { key: "revenueTarget", label: "Monthly revenue target (₹)", kind: "currency", defaultValue: 200000, min: 0, max: 1000000000, step: 1000 },
      { key: "customerValue", label: "Average customer value (₹)", kind: "currency", defaultValue: 10000, min: 0, max: 10000000, step: 100 },
      { key: "leadConversion", label: "Lead-to-customer conversion (%)", kind: "number", defaultValue: 10, min: 0, max: 100, step: 0.5 },
      { key: "websiteConversion", label: "Website visitor-to-lead conversion (%)", kind: "number", defaultValue: 2, min: 0, max: 100, step: 0.1 },
      { key: "costPerLead", label: "Cost per lead (₹, optional)", kind: "currency", defaultValue: 500, min: 0, max: 1000000, step: 25 },
    ], faqs: faq("lead generation calculator"),
  },
  {
    slug: "google-business-profile-audit", title: "Google Business Profile Self-Audit", cardTitle: "Google Business Profile Audit", category: "Business Growth", icon: "G", cta: "Optimise My Google Business Profile", serviceHref: "/services/google-business-profile",
    description: "Review your profile completeness with a transparent checklist and a prioritised list of opportunities. This is not a Google ranking score.",
    intro: "Use this self-assessment to review the completeness of your Google Business Profile. Your answers stay in this browser. The score is a checklist summary, not an official Google metric or a ranking prediction.",
    example: "A verified profile with accurate hours, current photos, answered reviews, and a linked website will score higher on this checklist than a profile missing those items. Google ranking depends on many factors outside this assessment.",
    methodology: "The score awards equal points across 12 checklist items. Each item marked complete contributes 100 ÷ 12 points, rounded to the nearest whole number. Incomplete items form the prioritised action checklist; verification, contact details, and business information are presented first.",
    fields: [
      ...["Profile verified", "Accurate business categories", "Business information complete", "Opening hours current", "Business description added", "Recent photos uploaded", "Reviews received", "Reviews answered", "Services listed", "Website linked", "Contact information correct", "Recent updates published"].map((label, index) => ({ key: `check${index + 1}`, label, kind: "toggle" as const, defaultValue: false })),
    ], faqs: faq("Google Business Profile self-audit"),
  },
  {
    slug: "website-seo-checker", title: "Website SEO Self-Audit Checklist", cardTitle: "Website SEO Self-Audit", category: "Digital Marketing", icon: "⌕", cta: "Request a Professional SEO Audit", serviceHref: "/services/ai-content-marketing",
    description: "Review foundational SEO checks with a checklist-based score. No live scan is performed and no technical results are fabricated.",
    intro: "Check foundational website SEO items yourself and get a clear list of gaps to review. This page does not crawl or scan a website, query Google, or fabricate technical findings.",
    example: "A site with HTTPS, responsive layouts, descriptive titles, a sitemap, helpful internal links, and useful local content can mark those checks complete. Use Search Console and a professional audit to validate live technical behavior.",
    methodology: "The score awards equal points across 12 manually assessed items. Each item marked complete contributes 100 ÷ 12 points, rounded to the nearest whole number. Missing items are shown in checklist order for review; the score does not estimate traffic, rankings, or Google quality.",
    fields: [
      ...["HTTPS enabled", "Mobile responsive", "Unique page titles", "Useful meta descriptions", "XML sitemap available", "Search Console connected", "Internal links make sense", "Images optimised", "Clear heading structure", "Local SEO details present", "Structured data matches content", "Useful original content"].map((label, index) => ({ key: `check${index + 1}`, label, kind: "toggle" as const, defaultValue: false })),
    ], faqs: faq("website SEO self-audit"),
  },
];

export const toolCategories = ["Website Development", "Digital Marketing", "Advertising", "Business Growth", "E-commerce", "Social Media"] as const;
export const toolBySlug = (slug: string) => tools.find((tool) => tool.slug === slug);
export const initialValues = (tool: ToolDefinition): Record<string, number | string | boolean> => Object.fromEntries(tool.fields.map((field) => [field.key, field.defaultValue]));
