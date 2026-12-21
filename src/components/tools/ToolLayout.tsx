import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs, faqPage } from "@/lib/schema";
import type { ToolDefinition } from "@/lib/tools/catalog";
import { ToolCalculator, RelatedTools } from "@/components/tools/ToolCalculator";
import { ToolFAQ } from "@/components/tools/ToolFAQ";

export function ToolLayout({ tool }: { tool: ToolDefinition }) {
  const faqSchema = faqPage(tool.faqs);
  const howTo = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.title,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: tool.description,
  };

  return <>
    <JsonLd data={breadcrumbs([{ name: "Home", url: "/" }, { name: "Free Tools", url: "/tools" }, { name: tool.cardTitle, url: `/tools/${tool.slug}` }])} />
    <JsonLd data={faqSchema} />
    <JsonLd data={howTo} />
    <div className="container mx-auto max-w-7xl px-4 pb-16 pt-8 md:px-6 md:pt-12">
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"><Link href="/" className="min-h-11 inline-flex items-center hover:text-foreground">Home</Link><ChevronRight size={14} aria-hidden="true" /><Link href="/tools" className="min-h-11 inline-flex items-center hover:text-foreground">Free tools</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page" className="text-foreground">{tool.cardTitle}</span></nav>
      <header className="mb-8 max-w-4xl"><p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{tool.category} · Free tool</p><h1 className="font-display text-balance text-3xl font-bold tracking-tight md:text-5xl">{tool.title}</h1><p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">{tool.description}</p></header>
      <ToolCalculator tool={tool} />
      <section className="mt-14 grid gap-8 border-t border-border pt-8 md:grid-cols-2">
        <div><h2 className="font-display text-2xl font-bold">How this works</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{tool.intro}</p></div>
        <div><h2 className="font-display text-2xl font-bold">Calculation methodology</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">{tool.methodology}</p></div>
        <div className="rounded-2xl border border-border bg-surface p-5"><h2 className="font-display text-lg font-bold">Example for an Indian business</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tool.example}</p></div>
        <div className="rounded-2xl border border-border bg-surface p-5"><h2 className="font-display text-lg font-bold">Use the result carefully</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">These outputs are estimates based on the values and assumptions shown. They are not a quote, a performance guarantee, tax or financial advice, Google ranking result, or measured website scan. Validate important decisions with your own records and the relevant professional.</p></div>
      </section>
      <ToolFAQ items={tool.faqs} />
      <section className="mt-12 flex flex-col gap-4 rounded-3xl bg-foreground p-6 text-background md:flex-row md:items-center md:justify-between md:p-8"><div><p className="font-mono text-xs uppercase tracking-[0.16em] text-background/60">Need a second opinion?</p><h2 className="mt-2 font-display text-2xl font-bold">Talk through your {tool.category.toLowerCase()} plan</h2><p className="mt-2 max-w-2xl text-sm leading-relaxed text-background/70">Explore the related Nexudyam service or discuss your requirements directly.</p></div><Link href={tool.serviceHref} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-background px-5 py-3 text-sm font-semibold text-foreground">Explore related service</Link></section>
      <RelatedTools currentSlug={tool.slug} />
    </div>
  </>;
}
