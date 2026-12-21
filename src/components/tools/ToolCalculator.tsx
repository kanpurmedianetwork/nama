"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, Clipboard, Printer, RotateCcw, ArrowUpRight } from "lucide-react";
import { tools, initialValues, type ToolDefinition, type ToolField } from "@/lib/tools/catalog";
import { calculateTool, formatRupees } from "@/lib/tools/calculations.mjs";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackToolEvent, trackWhatsAppClick } from "@/lib/tracking";

export function CurrencyInput({ field, value, onChange }: { field: ToolField; value: number; onChange: (value: number) => void }) {
  return <div className="relative"><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">₹</span><input id={field.key} aria-label={field.label} type="number" inputMode="decimal" min={field.min ?? 0} max={field.max} step={field.step ?? 1} value={value} onChange={(event) => onChange(Math.min(field.max ?? Number.POSITIVE_INFINITY, Math.max(field.min ?? 0, Number(event.target.value) || 0)))} className="min-h-12 w-full rounded-xl border border-border bg-background pl-8 pr-3 text-base text-foreground outline-none transition focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20" /></div>;
}

export function RangeSlider({ field, value, onChange }: { field: ToolField; value: number; onChange: (value: number) => void }) {
  const min = field.min ?? 0;
  const max = field.max ?? 100;
  const percent = max === min ? 0 : ((value - min) / (max - min)) * 100;
  return <div className="flex items-center gap-3"><input aria-label={field.label} type="range" min={min} max={max} step={field.step ?? 1} value={value} onChange={(event) => onChange(Number(event.target.value))} className="h-2 min-w-0 flex-1 cursor-pointer accent-foreground" style={{ background: `linear-gradient(to right, var(--foreground) ${percent}%, var(--color-border) ${percent}%)` }} /><span className="min-w-12 text-right font-mono text-sm tabular-nums">{value}{field.label.includes("%") ? "%" : ""}</span></div>;
}

export function CalculatorInput({ field, value, onChange }: { field: ToolField; value: number | string | boolean; onChange: (value: number | string | boolean) => void }) {
  if (field.kind === "toggle") return <label htmlFor={field.key} className="flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground"><span>{field.label}</span><input id={field.key} type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} className="size-5 accent-foreground" /></label>;
  if (field.kind === "select") return <div className="flex flex-col gap-2"><label htmlFor={field.key} className="text-sm font-medium text-foreground">{field.label}</label><select id={field.key} value={String(value)} onChange={(event) => onChange(event.target.value)} className="min-h-12 w-full rounded-xl border border-border bg-background px-3 text-base text-foreground outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20">{field.options?.map((option) => <option key={option}>{option}</option>)}</select></div>;
  return <div className="flex flex-col gap-2"><label htmlFor={field.key} className="text-sm font-medium text-foreground">{field.label}</label>{field.kind === "currency" ? <CurrencyInput field={field} value={Number(value)} onChange={onChange} /> : <input id={field.key} type="number" inputMode="decimal" min={field.min ?? 0} max={field.max} step={field.step ?? 1} value={Number(value)} onChange={(event) => onChange(Math.min(field.max ?? Number.POSITIVE_INFINITY, Math.max(field.min ?? 0, Number(event.target.value) || 0)))} className="min-h-12 w-full rounded-xl border border-border bg-background px-3 text-base text-foreground outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20" />}{field.hint && <span className="text-xs leading-relaxed text-muted-foreground">{field.hint}</span>}{field.label.includes("conversion") || field.label.includes("rate (%)") ? <RangeSlider field={field} value={Number(value)} onChange={onChange} /> : null}</div>;
}

export function ResultCard({ label, value, featured = false }: { label: string; value: string; featured?: boolean }) {
  return <div className={`rounded-2xl border p-4 ${featured ? "border-foreground bg-foreground text-background md:col-span-2" : "border-border bg-background text-foreground"}`}><p className={`text-xs font-medium ${featured ? "text-background/70" : "text-muted-foreground"}`}>{label}</p><p className="mt-2 text-xl font-semibold leading-snug text-pretty md:text-2xl">{value}</p></div>;
}

export function BreakdownTable({ rows }: { rows: [string, number | null][] }) {
  return <div className="overflow-hidden rounded-2xl border border-border"><table className="w-full text-left text-sm"><caption className="sr-only">Calculated itemised breakdown</caption><tbody>{rows.map(([label, amount]) => <tr key={label} className="border-b border-border last:border-0"><th scope="row" className="px-4 py-3 font-medium text-muted-foreground">{label}</th><td className="px-4 py-3 text-right tabular-nums">{amount === null ? "Not available" : formatRupees(amount)}</td></tr>)}</tbody></table></div>;
}

export function InteractiveChart({ rows }: { rows: { label: string; value: number }[] }) {
  const max = Math.max(...rows.map((row) => Math.abs(row.value)), 1);
  return <div aria-label="Comparison of calculated values" className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-4">{rows.map((row) => <div key={row.label} className="flex flex-col gap-2"><div className="flex justify-between gap-3 text-sm"><span>{row.label}</span><span className="font-mono tabular-nums">{formatRupees(row.value)}</span></div><div className="h-3 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-foreground transition-[width] duration-300" style={{ width: `${Math.max(1, Math.abs(row.value) / max * 100)}%` }} /></div></div>)}</div>;
}

export function WhatsAppQuoteButton({ tool, values, result }: { tool: ToolDefinition; values: Record<string, number | string | boolean>; result: ReturnType<typeof calculateTool> }) {
  const [includeResult, setIncludeResult] = useState(false);
  const websiteQuote = tool.slug === "website-cost-calculator";
  const shareableSummary = result.metrics.filter((item) => item.featured).map((item) => `${item.label}: ${item.value}`).join("\n");
  const message = websiteQuote
    ? `Hi Nexudyam,\n\nI used your Website Cost Calculator.\nWebsite type: ${values.websiteType}\nPages: ${values.pages}\nRequirements: ${result.quoteRequirements}\nEstimated delivery preference: ${values.timeline}\nEstimated cost: ${result.quoteRange}\n\nPlease share an exact website quotation.`
    : `Hi Nexudyam,\n\nI used your ${tool.cardTitle}. Please share guidance for my business.${includeResult && shareableSummary ? `\n\nI chose to include this calculated result:\n${shareableSummary}` : ""}`;
  const href = buildWhatsAppUrl({ message, pagePath: `/tools/${tool.slug}` });
  return <div className="flex flex-col gap-3"><details className="rounded-xl border border-border bg-surface"><summary className="min-h-12 cursor-pointer px-4 py-3 text-sm font-medium text-foreground">Preview WhatsApp message</summary><pre className="whitespace-pre-wrap break-words border-t border-border px-4 py-3 font-sans text-sm leading-relaxed text-muted-foreground">{message}</pre></details>{!websiteQuote && <label className="flex min-h-12 items-start gap-3 text-sm leading-relaxed text-muted-foreground"><input type="checkbox" checked={includeResult} onChange={(event) => setIncludeResult(event.target.checked)} className="mt-1 size-4 accent-foreground" />Include my calculated result in the message I open</label>}<a href={href} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick({ eventType: "tool", buttonLocation: "tool_result_cta", serviceName: tool.title })} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-center text-sm font-semibold text-background transition hover:opacity-90">{tool.cta}<ArrowUpRight aria-hidden="true" size={17} /></a></div>;
}

export function ToolCalculator({ tool }: { tool: ToolDefinition }) {
  const [values, setValues] = useState(() => initialValues(tool));
  const [started, setStarted] = useState(false);
  const [copied, setCopied] = useState(false);
  const completedRef = useRef(false);
  const result = useMemo(() => calculateTool(tool.slug, values), [tool.slug, values]);
  useEffect(() => { trackToolEvent("tool_view", tool.slug); }, [tool.slug]);
  useEffect(() => {
    if (started && !completedRef.current) {
      completedRef.current = true;
      trackToolEvent("tool_complete", tool.slug);
    }
  }, [started, values, tool.slug]);
  const updateValue = (key: string, value: number | string | boolean) => {
    if (!started) { setStarted(true); trackToolEvent("tool_start", tool.slug); }
    setValues((current) => ({ ...current, [key]: value }));
    setCopied(false);
  };
  const copyResults = async () => {
    const text = [tool.title, ...result.metrics.map((item) => `${item.label}: ${item.value}`)].join("\n");
    try { await navigator.clipboard.writeText(text); setCopied(true); trackToolEvent("tool_result_copy", tool.slug); } catch { setCopied(false); }
  };
  const reset = () => {
    setValues(initialValues(tool)); setStarted(false); setCopied(false); completedRef.current = false; trackToolEvent("tool_reset", tool.slug);
  };
  const print = () => { trackToolEvent("tool_print", tool.slug); window.print(); };
  const inputGroups = tool.fields.some((field) => field.kind === "toggle") && tool.fields.length > 6 ? [tool.fields.slice(0, 6), tool.fields.slice(6)] : [tool.fields];

  return <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-start" aria-label={`${tool.title} inputs and results`}>
    <div className="rounded-3xl border border-border bg-surface p-4 md:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Your assumptions</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Calculations run locally in this browser.</p></div><button type="button" onClick={reset} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-surface"><RotateCcw size={15} aria-hidden="true" />Reset</button></div>
      {inputGroups.map((group, groupIndex) => <div key={groupIndex} className="flex flex-col gap-4">{groupIndex > 0 && <h2 className="mt-2 border-t border-border pt-5 font-display text-lg font-semibold">Checklist</h2>}{group.map((field) => <CalculatorInput key={field.key} field={field} value={values[field.key]} onChange={(value) => updateValue(field.key, value)} />)}</div>)}
    </div>
    <div className="flex flex-col gap-4 lg:sticky lg:top-24"><div className="rounded-3xl border border-border bg-surface p-4 md:p-6"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">Your estimate</p><p className="mt-1 text-xs text-muted-foreground">Indicative only · assumptions shown below</p></div><div className="flex gap-2"><button type="button" onClick={copyResults} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-3 text-sm" aria-label="Copy results"><Clipboard size={15} aria-hidden="true" />{copied ? <><Check size={15} aria-hidden="true" />Copied</> : "Copy"}</button><button type="button" onClick={print} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-3 text-sm"><Printer size={15} aria-hidden="true" />Print</button></div></div>
        <div className="grid gap-3 sm:grid-cols-2">{result.metrics.map((metric) => <ResultCard key={metric.label} {...metric} />)}</div>
        {result.breakdown && <div className="mt-5"><h2 className="mb-3 font-display text-lg font-semibold">Itemised breakdown</h2><BreakdownTable rows={result.breakdown} /></div>}
        {result.chart && <div className="mt-5"><h2 className="mb-3 font-display text-lg font-semibold">Revenue and costs</h2><InteractiveChart rows={result.chart} /></div>}
        {result.actionKeys && <div className="mt-5"><h2 className="mb-3 font-display text-lg font-semibold">Prioritised opportunities</h2><ol className="flex flex-col gap-2">{result.actionKeys.length ? result.actionKeys.map((key, index) => <li key={key} className="flex gap-3 rounded-xl border border-border bg-background p-3 text-sm"><span className="font-mono text-muted-foreground">{index + 1}.</span>{tool.fields.find((field) => field.key === key)?.label}</li>) : <li className="rounded-xl border border-border bg-background p-3 text-sm">All checklist items are marked complete. Review them periodically.</li>}</ol><p className="mt-3 text-xs leading-relaxed text-muted-foreground">This checklist score is a self-assessment, not an official Google score or a live technical scan.</p></div>}
      </div><WhatsAppQuoteButton tool={tool} values={values} result={result} />
    </div>
  </section>;
}

export function RelatedTools({ currentSlug }: { currentSlug: string }) {
  return <section aria-labelledby="related-tools-heading" className="mt-14 border-t border-border pt-8"><div className="mb-5 flex items-end justify-between gap-4"><h2 id="related-tools-heading" className="font-display text-2xl font-bold">More free business tools</h2><Link href="/tools" className="text-sm font-medium underline underline-offset-4">All tools</Link></div><div className="grid gap-3 sm:grid-cols-2">{tools.filter((tool) => tool.slug !== currentSlug).slice(0, 4).map((tool) => <Link key={tool.slug} href={`/tools/${tool.slug}`} onClick={() => trackToolEvent("related_tool_click", tool.slug)} className="group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-border bg-background p-4 transition hover:border-foreground"><span><span className="block font-semibold">{tool.cardTitle}</span><span className="mt-1 block text-sm text-muted-foreground">{tool.category}</span></span><ArrowUpRight size={18} aria-hidden="true" className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>)}</div></section>;
}
