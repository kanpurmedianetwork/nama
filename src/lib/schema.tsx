import React from "react";

export interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nexudyam",
  legalName: "Redside Technologies India",
  url: "https://www.nexudyam.in",
  logo: "https://www.nexudyam.in/logo.png",
  image: "https://www.nexudyam.in/og/home.png",
  email: "support@nexudyam.in",
  telephone: "+91-9161881100",
  priceRange: "₹4,999 - ₹18,999",
  description:
    "Nexudyam (a unit of Redside Technologies India) is a lead-generation digital marketing and branding agency for startups and MSMEs across India.",
  areaServed: "IN",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9161881100",
      contactType: "sales and customer support",
      availableLanguage: ["English", "Hindi"],
      areaServed: "IN",
    },
  ],
  sameAs: [
    "https://share.google/B15NK2QgaMEn9hpoX",
    "https://www.linkedin.com/company/nexudyam",
    "https://www.instagram.com/nexudyam",
  ],
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Nexudyam",
  url: "https://www.nexudyam.in",
};

export function faqPage(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

function toIsoDate(value: string): string {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString();
}

export function article({
  title,
  description,
  datePublished,
  dateModified,
  authorName = "Akash Kumar",
  url,
  imageUrl = "https://www.nexudyam.in/og/default.png",
}: {
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  authorName?: string;
  url: string;
  imageUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    image: imageUrl,
    datePublished: toIsoDate(datePublished),
    dateModified: toIsoDate(dateModified),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: "Founder & Lead Consultant",
    },
    publisher: {
      "@type": "Organization",
      name: "Nexudyam",
      logo: {
        "@type": "ImageObject",
        url: "https://www.nexudyam.in/logo.png",
      },
    },
  };
}

export function breadcrumbs(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `https://www.nexudyam.in${item.url}`,
    })),
  };
}

export function serviceSchema({
  name,
  description,
  url,
  serviceType,
  price,
  priceCurrency = "INR",
}: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  price?: string | number;
  priceCurrency?: string;
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType,
    provider: {
      "@type": "Organization",
      name: "Nexudyam",
      url: "https://www.nexudyam.in",
    },
    areaServed: "IN",
  };

  const exactPrice = typeof price === "number"
    ? price.toString()
    : typeof price === "string" && /^[₹\s]*[\d,]+$/.test(price.trim())
      ? price.replace(/[^0-9]/g, "")
      : undefined;

  if (exactPrice) {
    schema.offers = {
      "@type": "Offer",
      price: exactPrice,
      priceCurrency,
    };
  }

  return schema;
}
