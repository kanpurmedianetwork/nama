"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { pushDataLayerEvent } from "@/lib/tracking";
import { getWhatsAppServiceForPath, getWhatsAppServiceName } from "@/lib/whatsapp";

export function PageViewEvents() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    const serviceKey = getWhatsAppServiceForPath(pathname);
    const shared = {
      page_path: pathname,
      traffic_source: getTrafficSource(),
      ...(serviceKey ? { service_name: getWhatsAppServiceName(serviceKey) } : {}),
    };

    if (pathname === "/pricing") {
      pushDataLayerEvent("view_pricing", shared);
    } else if (pathname === "/services" || pathname.startsWith("/services/") || pathname === "/ecom-websites" || pathname.startsWith("/solutions/") || pathname.startsWith("/use-cases/")) {
      pushDataLayerEvent("view_service", shared);
    }
  }, [pathname]);

  return null;
}

function getTrafficSource(): string {
  if (typeof window === "undefined") return "direct";
  const utmSource = new URLSearchParams(window.location.search).get("utm_source");
  if (utmSource) return utmSource.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 80) || "direct";
  if (!document.referrer) return "direct";
  try {
    return new URL(document.referrer).hostname.slice(0, 100) || "referral";
  } catch {
    return "referral";
  }
}
