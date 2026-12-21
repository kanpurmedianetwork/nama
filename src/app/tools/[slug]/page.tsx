import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { tools, toolBySlug } from "@/lib/tools/catalog";
import { BASE_URL } from "@/lib/metadata";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) return { title: "Tool Not Found | Nexudyam", robots: { index: false, follow: false } };
  return {
    title: `${tool.title} | Free Nexudyam Tool`,
    description: tool.description,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: { title: `${tool.title} | Nexudyam`, description: tool.description, url: `${BASE_URL}/tools/${tool.slug}`, type: "website", siteName: "Nexudyam" },
    twitter: { card: "summary", title: `${tool.title} | Nexudyam`, description: tool.description },
  };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = toolBySlug(slug);
  if (!tool) notFound();
  return <ToolLayout tool={tool} />;
}
