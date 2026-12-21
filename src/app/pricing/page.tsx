import { PricingCard } from "@/components/ui/PricingCard";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { PRICING_PACKAGES } from "@/lib/constants";

export const metadata = pageMetadata({
  title: "Digital Marketing Packages for Indian MSMEs | Nexudyam",
  description: "Simple monthly packages starting ₹4,999. Brand identity, social media, ads management, and website development for Indian small businesses.",
  path: "/pricing",
});

const faqData = [
  {
    question: "What is Nexudyam and what does it do?",
    answer: "Nexudyam is a lead-generation digital marketing agency built for Indian startups and MSMEs. We help businesses build authority, generate qualified customer inquiries, and scale through brand identity design, conversion-focused websites, Google Maps local SEO, and Meta/Google Ads with zero long-term lock-in."
  },
  {
    question: "How much does Nexudyam charge?",
    answer: `Our packages start at ${PRICING_PACKAGES.Launch.displayPrice}/month for the Launch plan, which includes brand identity design, Google Business Profile setup, and 8 social posts. Grow is ${PRICING_PACKAGES.Grow.displayPrice}/month and includes a custom 5-page website and Meta/Google Ads setup.`
  },
  {
    question: "Are there any hidden costs?",
    answer: "The monthly package price is Nexudyam's service fee. Any advertising spend is paid separately to Google or Meta; the amount is agreed based on your market and campaign objectives before launch."
  }
];

export default function PricingPage() {
  return (
    <>
      <JsonLd 
        type="BreadcrumbList"
        data={{
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://www.nexudyam.in"
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Pricing",
              item: "https://www.nexudyam.in/pricing"
            }
          ]
        }}
      />
      <JsonLd 
        type="FAQPage"
        data={{
          mainEntity: faqData.map(faq => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer
            }
          }))
        }}
      />
      <div className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Affordable Digital Marketing Packages for Startups &amp; MSMEs
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose a monthly service package for your business stage. Advertising spend, when applicable, is paid separately to the platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
            <PricingCard 
              name="Launch"
              target="Idea-stage businesses"
              features={[
                "Brand identity (logo + palette + guide)",
                "Google Business Profile setup",
                "8 AI-powered social posts/month",
                "WhatsApp support"
              ]}
            />
            <PricingCard 
              name="Grow"
              target="Growing brands"
              isPopular={true}
              features={[
                "Everything in Launch, plus:",
                "5-page website development",
                "Meta Ads + Google Ads setup",
                "16 posts + 4 Reels/month",
                "Monthly performance report"
              ]}
            />
            <PricingCard 
              name="Scale"
              target="Established businesses"
              features={[
                "Everything in Grow, plus:",
                "Full ads management",
                "Event promotion (1/month)",
                "Shopify / E-com store setup",
                "Priority support"
              ]}
            />
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-center mb-10">Pricing FAQs</h2>
            <Accordion items={faqData} />
          </div>
        </div>
      </div>
    </>
  );
}
