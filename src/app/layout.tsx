import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { PageViewEvents } from "@/components/analytics/PageViewEvents";
import Script from "next/script";
import { JsonLd, organization, website } from "@/lib/schema";

const syne = Syne({ 
  subsets: ["latin"], 
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nexudyam.in"),
  manifest: "/manifest.json",
  title: "Nexudyam | Digital Growth Services for Indian MSMEs",
  description: "Website development, advertising, branding, social media and local SEO services for Indian startups and small businesses.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.nexudyam.in",
    siteName: "Nexudyam",
    title: "Nexudyam | Lead Generation for Indian MSMEs",
    description: "More leads for Indian startups and MSMEs through Meta & Google Ads, fast websites, brand identity and AI-assisted content. Get a free lead audit.",
    images: [
      {
        url: "https://www.nexudyam.in/og/home.png",
        width: 1200,
        height: 630,
        alt: "Nexudyam | Lead Generation for Indian MSMEs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexudyam | Lead Generation for Indian MSMEs",
    description: "More leads for Indian startups and MSMEs through Meta & Google Ads, fast websites, brand identity and AI-assisted content. Get a free lead audit.",
    images: ["https://www.nexudyam.in/og/home.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    apple: "/logo.png",
    shortcut: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} bg-background font-sans antialiased scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className="bg-background text-foreground min-h-screen flex flex-col">
        {/* Google Tag Manager is the single analytics entry point; configure GA4 tags in its container. */}
        <Script id="google-tag-manager" strategy="lazyOnload">
          {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-TW7KHTGT');
          `}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TW7KHTGT"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <JsonLd data={organization} />
        <JsonLd data={website} />
        <Navbar />
        <PageViewEvents />
        <main className="flex-grow pt-24 pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
