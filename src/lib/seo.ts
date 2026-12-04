import { site } from "./site-data";

export const localAreas = [
  "Kota Yogyakarta",
  "Sleman",
  "Bantul",
  "Kulon Progo",
  "Gunungkidul",
] as const;

export const coreLocalKeywords = [
  "jasa pembuatan website Jogja",
  "bikin website Jogja",
  "jasa website Yogyakarta",
  "jasa website Sleman",
  "jasa website Bantul",
  "jasa website Kulon Progo",
  "jasa website Gunungkidul",
  "website UMKM Jogja",
] as const;

/** Everything <Base> needs to emit <title>, canonical, OG and Twitter tags. */
export type PageMeta = {
  /** Raw title. The document <title> gets " | Bikin Website Jogja" appended (except on the home page); og/twitter titles stay raw. */
  title: string;
  description: string;
  /** Absolute canonical URL. */
  canonical: string;
  keywords: string[];
  /** Site-relative or absolute image URL. */
  image: string;
  imageAlt: string;
  ogType: "website" | "article";
  article?: { publishedTime: string; modifiedTime: string; authors: string[]; tags: string[] };
};

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  includeLocalKeywords?: boolean;
};

export function createMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/og-image.png",
  includeLocalKeywords = true,
}: MetadataInput): PageMeta {
  return {
    title,
    description,
    canonical: path === "/" ? site.url : `${site.url}${path}`,
    keywords: [...new Set([...keywords, ...(includeLocalKeywords ? coreLocalKeywords : [])])],
    image,
    imageAlt: `${title} - ${site.name}`,
    ogType: "website",
  };
}
