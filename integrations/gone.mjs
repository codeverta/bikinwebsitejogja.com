import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { gonePrefixes } from "../src/lib/redirects.mjs";

/**
 * After the Vercel adapter writes `.vercel/output/config.json`, insert a route
 * that answers legacy prefixes with HTTP 410 straight from Vercel's routing
 * layer (no Function, no CPU). Must sit before `{ handle: "filesystem" }`.
 */
export function gone() {
  return {
    name: "gone-410",
    hooks: {
      "astro:build:done": async ({ logger }) => {
        const file = fileURLToPath(new URL("../.vercel/output/config.json", import.meta.url));
        const config = JSON.parse(await readFile(file, "utf8"));
        const src = `^/(?:${gonePrefixes.join("|")})(?:/.*)?$`;
        const route = {
          src,
          status: 410,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, s-maxage=31536000, max-age=86400",
          },
        };
        const redirectsEnd = config.routes.findIndex((r) => r.handle === "filesystem");
        config.routes.splice(redirectsEnd === -1 ? 0 : redirectsEnd, 0, route);
        await writeFile(file, JSON.stringify(config, null, 2));
        logger.info(`added 410 route for ${gonePrefixes.length} legacy prefixes`);
      },
    },
  };
}
