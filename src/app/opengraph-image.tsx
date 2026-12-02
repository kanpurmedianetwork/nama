import { serveStaticOgImage } from "@/lib/og-image";

export const runtime = "nodejs";
export const alt = "Nexudyam | We Fix What's Broken Between the Click and the Customer.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return serveStaticOgImage();
}
