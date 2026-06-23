import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";

const routes = [
  "/", "/about", "/doctors", "/departments", "/services", "/health-packages",
  "/appointment", "/telemedicine", "/pharmacy", "/lab-reports", "/insurance",
  "/ambulance", "/blood-bank", "/vaccine-schedule", "/blog", "/health-tools",
  "/health-tools/bmi", "/symptom-checker", "/gallery", "/testimonials", "/faq",
  "/careers", "/contact", "/emergency", "/privacy", "/terms", "/sitemap",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = routes.map((p) =>
          `  <url><loc>${BASE_URL}${p}</loc><changefreq>weekly</changefreq><priority>${p === "/" ? "1.0" : "0.7"}</priority></url>`,
        ).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
