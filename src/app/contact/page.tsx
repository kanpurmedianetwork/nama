import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhatsAppRequirementBuilder } from "@/components/ui/WhatsAppRequirementBuilder";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/constants";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Nexudyam | Growth Marketing Support",
  description: "Contact Nexudyam directly on WhatsApp or call +91-9161881100 to discuss website, marketing and branding services.",
  path: "/contact",
});

export default function ContactPage() {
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
              name: "Contact",
              item: "https://www.nexudyam.in/contact"
            }
          ]
        }}
      />
      <div className="py-20 md:py-32 bg-surface">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Contact Our Growth &amp; Strategy Team
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Let&apos;s talk about your business growth. Choose an optional service, budget or timeline and continue directly to WhatsApp. Your selections stay in your browser until you open the chat.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl border border-border shadow-sm">
                <h3 className="font-display font-bold text-xl mb-6">Contact Information</h3>
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="bg-brand/10 p-3 rounded-lg text-brand mr-4">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Phone / WhatsApp</p>
                      <a href="tel:+919161881100" className="text-muted-foreground hover:text-brand transition-colors block mt-1">{CONTACT_PHONE}</a>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand/10 p-3 rounded-lg text-brand mr-4">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Email</p>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: `<!--email_off--><a href="mailto:${CONTACT_EMAIL}" class="text-muted-foreground hover:text-brand transition-colors block mt-1">${CONTACT_EMAIL}</a><!--/email_off-->`
                        }}
                      />
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand/10 p-3 rounded-lg text-brand mr-4">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Registered Office &amp; Operations</p>
                      <p className="text-muted-foreground mt-1">
                        Kanpur, Uttar Pradesh, India
                      </p>
                      <p className="text-xs text-brand font-medium mt-1">Remote-first nationwide delivery across India</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand/10 p-3 rounded-lg text-brand mr-4">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Business Hours</p>
                      <p className="text-muted-foreground mt-1">Mon - Sat: 10:00 AM - 7:00 PM<br/>Sun: Closed</p>
                    </div>
                  </li>
                </ul>
                
                <div className="mt-8 pt-8 border-t border-border">
                  <WhatsAppButton text="Chat on WhatsApp" buttonLocation="contact_information" className="w-full min-h-12 bg-foreground text-background py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-brand-dark transition-colors shadow-md" />
                </div>
              </div>
            </div>

            {/* Optional requirement selections are encoded locally into a WhatsApp draft. */}
            <div className="lg:col-span-3 flex flex-col justify-center">
              <WhatsAppRequirementBuilder />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
