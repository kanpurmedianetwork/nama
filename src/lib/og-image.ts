import fs from "fs";
import path from "path";

/**
 * Serves the pre-rendered 1200x630 social preview card for dynamic metadata routes.
 */
export function serveStaticOgImage(): Response {
  const filePath = path.join(process.cwd(), "public", "og", "home.png");
  const buffer = fs.readFileSync(filePath);
  return new Response(buffer, {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
