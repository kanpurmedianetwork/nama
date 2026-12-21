import { JsonLd } from "@/components/seo/JsonLd";
import { ToolsDirectory } from "@/components/tools/ToolsDirectory";
import { breadcrumbs } from "@/lib/schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Free Business & Digital Marketing Tools | Nexudyam",
  description: "Use free Indian business calculators for website costs, marketing budgets, ROAS, e-commerce profit, leads, social engagement, SEO, and Google Business Profile.",
  path: "/tools",
});

export default function ToolsPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Home", url: "/" }, { name: "Free Business Tools", url: "/tools" }])} />
    <div className="container mx-auto max-w-7xl px-4 pb-20 pt-10 md:px-6 md:pt-16">
      <header className="mb-10 max-w-4xl"><p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Free tools · No sign-up · No email gate</p><h1 className="font-display text-balance text-4xl font-bold tracking-tight md:text-6xl">Free Business &amp; Digital Marketing Tools</h1><p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">Make clearer next-step decisions with practical calculators and honest self-audits for Indian businesses. Your entries stay in your browser; nothing is sent unless you choose to open and send a WhatsApp message.</p></header>
      <ToolsDirectory />
      <section className="mt-14 rounded-3xl border border-border bg-surface p-6 md:p-8"><p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">How to use these tools</p><h2 className="mt-2 font-display text-2xl font-bold">Start with your own numbers and assumptions</h2><p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">Results are indicative planning aids, not guaranteed outcomes, formal quotations, live website scans, official Google scores, or industry benchmarks. Adjust the assumptions, compare scenarios, and speak with a relevant professional before making material business decisions.</p></section>
    </div>
  </>;
}
