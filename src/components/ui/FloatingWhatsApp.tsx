"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getPrefilledWhatsAppUrl, trackWhatsAppClick } from "@/lib/tracking";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [isHomeHeroVisible, setIsHomeHeroVisible] = useState(pathname === "/");

  useEffect(() => {
    if (pathname !== "/") return;

    const hero = document.getElementById("home-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsHomeHeroVisible(entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackWhatsAppClick({ source: "floating_button" });
    // Update href dynamically with latest page title and UTM context right before navigation
    const targetUrl = getPrefilledWhatsAppUrl();
    e.currentTarget.href = targetUrl;
  };

  return (
    <a
      href="https://wa.me/919161881100"
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-40 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-[#25D366] p-3 text-foreground shadow-xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl sm:px-5 sm:py-3 font-sans font-bold text-sm md:text-base ${pathname === "/" && isHomeHeroVisible ? "hidden sm:flex" : "flex"}`}
      aria-label="WhatsApp Us - Chat with Nexudyam"
    >
      <div className="relative hidden h-2 w-2 sm:flex">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
      </div>
      <MessageCircle size={18} className="fill-white/15" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
