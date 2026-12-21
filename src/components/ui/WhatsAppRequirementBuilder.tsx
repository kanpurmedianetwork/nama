"use client";

import { useState } from "react";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { buildWhatsAppUrl, getWhatsAppServiceName, WHATSAPP_SERVICE_LABELS, type WhatsAppServiceKey } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/tracking";

interface WhatsAppRequirementBuilderProps {
  defaultService?: WhatsAppServiceKey;
}

const budgetOptions = ["Under ₹10,000/month", "₹10,000–₹25,000/month", "₹25,000–₹50,000/month", "₹50,000+/month"];
const timelineOptions = ["Within 1 week", "Within 2–4 weeks", "Within 1–3 months", "Flexible"];

export function WhatsAppRequirementBuilder({ defaultService }: WhatsAppRequirementBuilderProps) {
  const [service, setService] = useState<WhatsAppServiceKey | "">(defaultService ?? "");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const href = buildWhatsAppUrl({
    serviceKey: service || undefined,
    selections: { budget, timeline },
  });

  return (
    <section aria-labelledby="requirements-heading" className="w-full max-w-2xl mx-auto rounded-2xl border border-border bg-background p-5 text-left shadow-sm sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <SlidersHorizontal size={19} aria-hidden="true" />
        </span>
        <div>
          <h3 id="requirements-heading" className="font-display text-xl font-bold text-foreground">Shape your enquiry</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">Optional details are added to your WhatsApp draft only.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-2 text-sm font-semibold text-foreground">
          Service <span className="font-normal text-muted-foreground">Optional</span>
          <select value={service} onChange={(event) => setService(event.target.value as WhatsAppServiceKey | "")} className="min-h-11 rounded-lg border border-border bg-background px-3 text-base font-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <option value="">Choose a service</option>
            {Object.entries(WHATSAPP_SERVICE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-foreground">
          Budget <span className="font-normal text-muted-foreground">Optional</span>
          <select value={budget} onChange={(event) => setBudget(event.target.value)} className="min-h-11 rounded-lg border border-border bg-background px-3 text-base font-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <option value="">Not specified</option>
            {budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-foreground">
          Timeline <span className="font-normal text-muted-foreground">Optional</span>
          <select value={timeline} onChange={(event) => setTimeline(event.target.value)} className="min-h-11 rounded-lg border border-border bg-background px-3 text-base font-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <option value="">Not specified</option>
            {timelineOptions.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
      </div>

      <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ eventType: "tool", serviceName: getWhatsAppServiceName(service || undefined), buttonLocation: "requirement_builder" })} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-3 text-base font-bold text-background transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto">
        Discuss on WhatsApp <ArrowRight size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
