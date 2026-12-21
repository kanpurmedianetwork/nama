import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy | Nexudyam",
  description: "Nexudyam's privacy policy explains how we collect, use, and protect your personal information.",
  path: "/privacy",
});

export default function PrivacyPolicyPage() {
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
              name: "Privacy Policy",
              item: "https://www.nexudyam.in/privacy"
            }
          ]
        }}
      />
      <div className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="mb-16">
          <p className="font-mono text-sm text-subtle-foreground uppercase tracking-wider mb-4">
            Last updated: December 21, 2026
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Your privacy matters to us. This policy outlines how Nexudyam collects, uses, and safeguards your information.
          </p>
        </div>

        <div className="space-y-12 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
            <p className="mb-4">
              Nexudyam, headquartered in Kanpur, Uttar Pradesh, India, may receive information you choose to share directly with us. Website enquiry selections are held in page state and placed into a WhatsApp draft only when you choose to open it; this website does not submit or store those selections.
            </p>
            <ul className="space-y-3 ml-6">
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span><span><strong className="text-foreground">WhatsApp communication:</strong> If you choose to open WhatsApp and send a message, the information in that message is handled by WhatsApp/Meta and by Nexudyam after receipt. The website does not transmit selections before you choose to continue.</span></li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span><span><strong className="text-foreground">Website analytics:</strong> Google Tag Manager is loaded for analytics configuration. Website events include page paths, CTA categories, service/package labels and traffic-source categories; they do not include WhatsApp message text or visitor contact details. The GTM container may set cookies or load tags according to its configuration.</span></li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We use the information collected to:</p>
            <ul className="space-y-3 ml-6">
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Respond to your inquiries and provide customer support</li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Deliver and improve our digital marketing, branding, and advertising services</li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Send service updates and relevant communications (with your consent)</li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Analyze website traffic and user behavior to improve our platform</li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Comply with legal obligations under Indian law</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">3. Information Sharing</h2>
            <p>
              Nexudyam does not sell your personal information. When you choose to open WhatsApp, Meta processes the message under WhatsApp&apos;s privacy terms. Analytics tags, if enabled in the Google Tag Manager container, may send the non-personal event fields described above to their configured providers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">4. Data Security</h2>
            <p>
              This website does not maintain a lead database or store enquiry selections. Website delivery uses HTTPS. Information you choose to send through WhatsApp is subject to the security and privacy practices of that service; no method of transmission over the internet is completely secure.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">5. Third-Party Services</h2>
            <p className="mb-4">The site loads Google Tag Manager, which can be configured to send analytics events to connected providers. The active GTM tags and consent settings are managed outside this codebase and should be reviewed by the site owner. WhatsApp opens only after you choose a WhatsApp link; the service is operated by Meta.</p>
            <p>Review the privacy information of any third-party service before sharing information with it.</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">6. Your Rights</h2>
            <p className="mb-4">Under applicable Indian data protection laws, you have the right to:</p>
            <ul className="space-y-3 ml-6">
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Access the personal data we hold about you</li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Request correction or deletion of your personal data</li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Withdraw consent for data processing at any time</li>
              <li className="flex items-start"><span className="text-foreground mr-3 font-bold">•</span>Lodge a complaint with the relevant data protection authority</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">7. Data Retention</h2>
            <p>
              This website does not retain enquiry form submissions or requirement-builder selections. If you choose to send a WhatsApp message, any retention after receipt is handled according to Nexudyam&apos;s business practices and applicable law; please contact us for a request concerning information you have shared.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">8. Changes to This Policy</h2>
            <p>
              Nexudyam reserves the right to update this Privacy Policy at any time. Changes will be posted on this page with a revised &quot;Last updated&quot; date. We encourage you to review this policy periodically.
            </p>
          </section>

          <section className="bg-surface border border-border p-8 rounded-2xl">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">Contact Us</h2>
            <p className="mb-2">If you have any questions about this Privacy Policy, please contact us:</p>
            <ul className="space-y-2 mt-4">
              <li
                dangerouslySetInnerHTML={{
                  __html: '<strong class="text-foreground">Email:</strong> <!--email_off-->support@nexudyam.in<!--/email_off-->'
                }}
              />
              <li><strong className="text-foreground">Phone:</strong> +91 91618 81100</li>
              <li><strong className="text-foreground">Address:</strong> Kanpur, Uttar Pradesh, India</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
    </>
  );
}
