// nexudyam.in configurable constants (A/B testing and contact info)

import { websitePricing } from "./tools/website-pricing.mjs";

export const HERO_CTA_TEXT = "Get Free Audit on WhatsApp";
export const HERO_SUB_CTA_TEXT = "Explore Packages";

export const WHATSAPP_NUMBER = "919161881100";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const PRICING_PACKAGES = {
  Launch: { name: "Launch", amountInr: 4999, displayPrice: "₹4,999" },
  Grow: { name: "Grow", amountInr: 9999, displayPrice: "₹9,999" },
  Scale: { name: "Scale", amountInr: 18999, displayPrice: "₹18,999" },
} as const;

export const STANDALONE_WEBSITE_PRICE_INR = websitePricing.publishedBaseInr;
export const CONTACT_EMAIL = "support@nexudyam.in";
export const CONTACT_PHONE = "+91-9161881100";
export const GOOGLE_MAPS_REVIEW_URL = "https://share.google/B15NK2QgaMEn9hpoX";

export const PARENT_COMPANY_TEXT = "Nexudyam is a unit of Redside Technologies India";
