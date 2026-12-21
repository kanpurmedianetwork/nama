"use client";

import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl, getWhatsAppServiceForPath, getWhatsAppServiceName, type WhatsAppPackageName, type WhatsAppServiceKey } from "@/lib/whatsapp";
import { trackPackageSelected, trackWhatsAppClick, type WhatsAppEventType } from "@/lib/tracking";

interface WhatsAppButtonProps {
  text?: string;
  className?: string;
  variant?: "primary" | "secondary" | "subtle";
  customMessage?: string;
  serviceKey?: WhatsAppServiceKey;
  serviceName?: string;
  packageName?: WhatsAppPackageName;
  eventType?: WhatsAppEventType;
  buttonLocation?: string;
}

export function WhatsAppButton({
  text = "Get Free Audit on WhatsApp",
  className,
  variant = "primary",
  customMessage,
  serviceKey,
  serviceName,
  packageName,
  eventType,
  buttonLocation = "content_cta",
}: WhatsAppButtonProps) {
  const pathname = usePathname();
  const activeService = serviceKey ?? getWhatsAppServiceForPath(pathname);
  const activeEventType = eventType ?? (packageName ? "pricing" : activeService ? "service" : "general");
  const href = buildWhatsAppUrl({ serviceKey: activeService, packageName, message: customMessage, pagePath: pathname });

  const defaultClasses = variant === "primary"
    ? "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-foreground px-8 py-4 text-base font-bold text-background shadow-md transition-all hover:bg-neutral-800 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    : "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-8 py-4 text-base font-bold text-foreground shadow-xs transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

  return (
    <a
      href={href}
      onClick={() => {
        if (packageName) trackPackageSelected(packageName);
        trackWhatsAppClick({
          eventType: activeEventType,
          serviceName: serviceName ?? getWhatsAppServiceName(activeService),
          packageName,
          buttonLocation,
        });
      }}
      target="_blank"
      rel="noopener noreferrer"
      className={className || defaultClasses}
    >
      <span>{text}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}
