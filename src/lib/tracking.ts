/** Pushes non-personal analytics events into Google Tag Manager's data layer. */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export type WhatsAppEventType = "general" | "service" | "pricing" | "audit" | "tool";

const WHATSAPP_EVENT_NAMES: Record<WhatsAppEventType, string> = {
  general: "whatsapp_click",
  service: "service_whatsapp_click",
  pricing: "pricing_whatsapp_click",
  audit: "audit_whatsapp_click",
  tool: "tool_whatsapp_click",
};

export type ToolEventName = "tool_view" | "tool_start" | "tool_complete" | "tool_reset" | "tool_result_copy" | "tool_print" | "related_tool_click";

export function trackToolEvent(event: ToolEventName, toolSlug: string) {
  pushDataLayerEvent(event, { tool_name: toolSlug, page_path: typeof window !== "undefined" ? window.location.pathname : "" });
}

export function pushDataLayerEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function trackWhatsAppClick(options: {
  eventType?: WhatsAppEventType;
  serviceName?: string;
  packageName?: string;
  buttonLocation?: string;
} = {}) {
  const eventType = options.eventType ?? "general";
  const params: Record<string, unknown> = {
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    button_location: options.buttonLocation ?? "unspecified",
    traffic_source: getTrafficSource(),
  };
  if (options.serviceName) params.service_name = options.serviceName;
  if (options.packageName) params.package_name = options.packageName;
  pushDataLayerEvent(WHATSAPP_EVENT_NAMES[eventType], params);
}

export function trackPackageSelected(packageName: string) {
  pushDataLayerEvent("select_package", {
    package_name: packageName,
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    button_location: "pricing_card",
    traffic_source: getTrafficSource(),
  });
}

export function trackPhoneClick() {
  pushDataLayerEvent("phone_click", {
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    button_location: "phone_link",
  });
}

function getTrafficSource(): string {
  if (typeof window === "undefined") return "direct";
  const source = new URLSearchParams(window.location.search).get("utm_source");
  if (source) return source.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80) || "direct";
  if (!document.referrer) return "direct";
  try {
    return new URL(document.referrer).hostname.slice(0, 100) || "referral";
  } catch {
    return "referral";
  }
}
