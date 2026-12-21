"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { toolCategories, tools } from "@/lib/tools/catalog";
import { trackToolEvent } from "@/lib/tracking";

export function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All tools");
  const filtered = useMemo(() => tools.filter((tool) => (category === "All tools" || tool.category === category) && `${tool.title} ${tool.description} ${tool.category}`.toLowerCase().includes(query.trim().toLowerCase())), [category, query]);
  return <div className="flex flex-col gap-6">
    <div className="relative"><label htmlFor="tools-search" className="sr-only">Search free tools</label><Search size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" /><input id="tools-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search calculators and audits" className="min-h-14 w-full rounded-2xl border border-border bg-background pl-12 pr-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-foreground/30" /></div>
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="group" aria-label="Filter tools by category">{["All tools", ...toolCategories].map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition ${category === item ? "border-foreground bg-foreground text-background" : "border-border bg-background text-foreground hover:border-foreground"}`}>{item}</button>)}</div>
    <p className="text-sm text-muted-foreground" aria-live="polite">{`${filtered.length} ${filtered.length === 1 ? "tool" : "tools"} available`}</p>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((tool, index) => <Link key={tool.slug} href={`/tools/${tool.slug}`} onClick={() => trackToolEvent("related_tool_click", tool.slug)} className="group flex min-h-60 flex-col rounded-3xl border border-border bg-background p-5 transition duration-200 hover:-translate-y-0.5 hover:border-foreground hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"><div className="mb-8 flex items-start justify-between"><span className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">No sign-up</span><span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">{tool.category}</span></div><h2 className="font-display text-xl font-bold leading-snug">{tool.cardTitle}</h2><p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{tool.description}</p><div className="mt-5 flex items-center justify-between border-t border-border pt-4"><span className="text-sm font-semibold">Use free tool</span><ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div><span className="sr-only">Tool {index + 1} of {filtered.length}</span></Link>)}</div>
    {filtered.length === 0 && <div className="rounded-3xl border border-dashed border-border p-8 text-center"><p className="font-semibold">No tools match that search.</p><p className="mt-2 text-sm text-muted-foreground">Try another phrase or choose a different category.</p><button type="button" onClick={() => { setQuery(""); setCategory("All tools"); }} className="mt-4 min-h-11 rounded-full border border-border px-4 text-sm font-medium">Clear filters</button></div>}
  </div>;
}
