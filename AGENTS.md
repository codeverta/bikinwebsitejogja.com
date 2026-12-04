# Astro project

Static Astro 7 site (`output: "static"`) deployed to Vercel with `@astrojs/vercel`. Keep it function-free: do not add SSR pages, API routes, or middleware — they invoke Vercel Functions and bill Fluid Active CPU. Check the installed Astro version's docs before using APIs that may have changed.

- Pages live in `src/pages`; shared `<head>` is `src/layouts/Base.astro` fed by `createMetadata()` in `src/lib/seo.ts`.
- Use `<a>` for links and `class` (not `className`). Use `astro:assets` `<Image>` with explicit `width`/`height` for images in `public/`.
- Redirects/410s are defined in `src/lib/redirects.mjs`.
