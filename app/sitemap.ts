import type { MetadataRoute } from "next";

import { locales, localePath, pages } from "@/lib/i18n";
import { site } from "./config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.domain}${path === "/" ? "" : path}`;
  return locales.flatMap((locale) =>
    pages.map((path) => ({
      url: url(localePath(locale, path)),
      lastModified: site.legalUpdated,
      alternates: { languages: { es: url(path), en: url(localePath("en", path)) } },
    })),
  );
}
