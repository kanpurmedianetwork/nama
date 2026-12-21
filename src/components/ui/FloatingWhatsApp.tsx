"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getWhatsAppServiceForPath, getWhatsAppServiceName } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/tracking";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const serviceKey = getWhatsAppServiceForPath(pathname);
  const href = buildWhatsAppUrl({ serviceKey, pagePath: pathname });

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur-md md:inset-auto md:bottom-6 md:right-6 md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
      <a
        href={href}
        onClick={() => trackWhatsAppClick({ eventType: serviceKey ? "service" : "general", serviceName: getWhatsAppServiceName(serviceKey), buttonLocation: "persistent_mobile_cta" })}
        target="_blank"
        rel="noopener noreferrer"
        className="mx-auto flex min-h-12 w-full max-w-xl items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 font-sans text-base font-bold text-white shadow-lg transition-colors hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 md:mx-0 md:w-auto md:min-w-44 md:shadow-xl"
        aria-label="Chat with Nexudyam on WhatsApp"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span className="md:hidden">Chat on WhatsApp</span>
        <span className="hidden md:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
