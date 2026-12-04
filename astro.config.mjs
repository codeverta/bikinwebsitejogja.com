// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { gone } from "./integrations/gone.mjs";
import { redirects } from "./src/lib/redirects.mjs";

// Fully static site: no Vercel Function is ever invoked for page views, so
// Fluid Active CPU stays at zero. Legacy redirects / 410s are handled by the
// Vercel edge routing layer (see integrations/gone.mjs).
export default defineConfig({
  site: "https://www.bikinwebsitejogja.com",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  adapter: vercel({
    imageService: true,
    imagesConfig: {
      sizes: [64, 128, 256, 320, 480, 640, 768, 1024, 1280, 1600, 1920],
      formats: ["image/avif", "image/webp"],
    },
  }),
  redirects,
  integrations: [gone()],
  vite: { plugins: [tailwindcss()] },
});
