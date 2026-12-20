import type { APIRoute } from "astro";
import { indexablePaths } from "../content/seo";

export const GET: APIRoute = ({ site }) => {
  const urls = [...indexablePaths("sk"), ...indexablePaths("en")]
    .map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`, { headers: { "Content-Type": "application/xml" } });
};
