import { site } from "@/lib/site-data";

export function GET() {
  return new Response(
    `User-Agent: *\nAllow: /\n\nHost: ${site.url}\nSitemap: ${site.url}/sitemap.xml\n`,
    { headers: { "content-type": "text/plain; charset=utf-8" } },
  );
}
