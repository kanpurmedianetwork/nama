export type ToolMetric = { label: string; value: string; featured?: boolean };
export type ToolCalculation = {
  metrics: ToolMetric[];
  breakdown?: [string, number | null][];
  chart?: { label: string; value: number }[];
  actionKeys?: string[];
  quoteRange?: string;
  quoteRequirements?: string;
};
export function calculateTool(slug: string, values: Record<string, number | string | boolean>): ToolCalculation;
export function formatRupees(value: number): string;
