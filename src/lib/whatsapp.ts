import { PRICING_PACKAGES, STANDALONE_WEBSITE_PRICE_INR, WHATSAPP_URL } from "@/lib/constants";

export const WHATSAPP_SERVICE_MESSAGES = {
  "website-development": "Hi Nexudyam, I want to develop a professional website for my business. Please share your packages and timeline.",
  "standalone-website": `Hi Nexudyam, I need standalone website development. The listed one-time price is ₹${new Intl.NumberFormat("en-IN").format(STANDALONE_WEBSITE_PRICE_INR)}. Please share the scope and timeline.`,
  ecommerce: "Hi Nexudyam, I want to start an online store. Please share your e-commerce development packages.",
  "social-media": "Hi Nexudyam, I am looking for social media management for my business. Please share your monthly packages.",
  "google-ads": "Hi Nexudyam, I want to generate leads through Google Ads. Please share your management charges.",
  "meta-ads": "Hi Nexudyam, I am interested in Facebook and Instagram advertising for my business.",
  branding: "Hi Nexudyam, I need professional branding and logo design services. Please share your portfolio and pricing.",
  "local-seo": "Hi Nexudyam, I want to improve my business visibility on Google and Google Maps.",
  "ai-content": "Hi Nexudyam, I am interested in AI-assisted content marketing for my business. Please share your services and packages.",
  "paid-ads": "Hi Nexudyam, I am interested in Meta and Google Ads management for my business. Please share your management packages and explain how advertising spend is billed separately.",
  custom: "Hi Nexudyam, I have custom business requirements. Please help me discuss a suitable solution.",
} as const;

export type WhatsAppServiceKey = keyof typeof WHATSAPP_SERVICE_MESSAGES;
export type WhatsAppPackageName = keyof typeof PRICING_PACKAGES;

export const WHATSAPP_SERVICE_LABELS: Record<WhatsAppServiceKey, string> = {
  "website-development": "Website Development",
  "standalone-website": "Standalone Website Development",
  ecommerce: "E-commerce Development",
  "social-media": "Social Media Management",
  "google-ads": "Google Ads",
  "meta-ads": "Meta Ads",
  branding: "Branding & Logo Design",
  "local-seo": "Local SEO / Google Business Profile",
  "ai-content": "AI Content Marketing",
  "paid-ads": "Meta & Google Ads Management",
  custom: "Custom Business Requirements",
};

const SERVICE_PATHS: Array<[string, WhatsAppServiceKey]> = [
  ["/services/website-development", "website-development"],
  ["/ecom-websites", "ecommerce"],
  ["/services/social-media-marketing", "social-media"],
  ["/services/meta-google-ads", "paid-ads"],
  ["/services/brand-identity", "branding"],
  ["/services/google-business-profile", "local-seo"],
  ["/services/ai-content-marketing", "ai-content"],
  ["/solutions/sell-online-shopify", "ecommerce"],
  ["/solutions/consistent-content", "social-media"],
  ["/solutions/not-showing-on-google", "local-seo"],
  ["/solutions/brand-or-product-launch", "branding"],
  ["/solutions/ads-not-generating-leads", "paid-ads"],
  ["/solutions/website-not-converting", "website-development"],
];

export function getWhatsAppServiceForPath(pathname: string): WhatsAppServiceKey | undefined {
  return SERVICE_PATHS.find(([path]) => pathname === path || pathname.startsWith(`${path}/`))?.[1];
}

export function getWhatsAppServiceName(serviceKey?: WhatsAppServiceKey): string | undefined {
  return serviceKey ? WHATSAPP_SERVICE_LABELS[serviceKey] : undefined;
}

export function getWhatsAppMessage(options: {
  serviceKey?: WhatsAppServiceKey;
  packageName?: WhatsAppPackageName;
  message?: string;
  pagePath?: string;
  selections?: { budget?: string; timeline?: string };
} = {}): string {
  const { serviceKey, packageName, message, pagePath, selections } = options;
  let result = message;

  if (!result && packageName) {
    const selectedPackage = PRICING_PACKAGES[packageName];
    result = `Hi Nexudyam, I am interested in the ${selectedPackage.name} plan at ${selectedPackage.displayPrice}/month. Please share the package details and how we can get started.`;
  }

  if (!result && serviceKey) result = WHATSAPP_SERVICE_MESSAGES[serviceKey];
  if (!result && pagePath === "/") {
    result = "Hi Nexudyam, I would like to discuss a free audit of my website and marketing. Please share a suitable time for a no-obligation consultation.";
  } else if (!result && pagePath === "/pricing") {
    result = "Hi Nexudyam, I am comparing your monthly packages. Please help me choose the right option for my business.";
  } else if (!result && pagePath === "/contact") {
    result = "Hi Nexudyam, I am on your contact page and would like to discuss a project for my business.";
  } else if (!result && pagePath?.startsWith("/blog/")) {
    result = `Hi Nexudyam, I read your article at ${pagePath} and would like to discuss a related marketing project.`;
  } else if (!result && pagePath?.startsWith("/case-studies/")) {
    result = `Hi Nexudyam, I reviewed the work described at ${pagePath} and would like to discuss a similar project.`;
  } else if (!result && pagePath?.startsWith("/use-cases/")) {
    result = `Hi Nexudyam, I am exploring your ${pagePath.split("/").at(-1)?.replaceAll("-", " ")} business use case. Please suggest a relevant plan.`;
  } else if (!result) {
    result = `Hi Nexudyam, I am viewing ${pagePath ?? "your website"} and would like to discuss support for my business. Please suggest a suitable next step.`;
  }

  const details: string[] = [];
  if (serviceKey) details.push(`Service: ${WHATSAPP_SERVICE_LABELS[serviceKey]}`);
  if (selections?.budget) details.push(`Budget: ${selections.budget}`);
  if (selections?.timeline) details.push(`Timeline: ${selections.timeline}`);

  return details.length > 0 ? `${result}\n\n${details.join("\n")}` : result;
}

export function buildWhatsAppUrl(options: Parameters<typeof getWhatsAppMessage>[0] = {}): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(getWhatsAppMessage(options))}`;
}
