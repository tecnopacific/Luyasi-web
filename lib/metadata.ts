import type { Metadata } from "next";

import { site } from "@/app/config";
import type { DocCopy } from "./content/types";
import { localePath, type Locale } from "./i18n";

const ogLocales: Record<Locale, string> = { es: "es_419", en: "en_US" };

export function alternates(locale: Locale, esPath: string): Metadata["alternates"] {
  return {
    canonical: localePath(locale, esPath),
    languages: { es: esPath, en: localePath("en", esPath), "x-default": esPath },
  };
}

export function openGraph(locale: Locale, esPath: string, title: string, description: string): Metadata["openGraph"] {
  return {
    type: "website",
    locale: ogLocales[locale],
    siteName: site.name,
    url: localePath(locale, esPath),
    title,
    description,
    images: [
      {
        url: "/brand/luyasi-symbol.png",
        width: 512,
        height: 512,
        alt: locale === "es" ? "Símbolo de Luyasi" : "Luyasi symbol",
      },
    ],
  };
}

export function docMetadata(doc: DocCopy, locale: Locale): Metadata {
  const { title, description } = doc[locale];
  return {
    title,
    description,
    alternates: alternates(locale, doc.path),
    openGraph: openGraph(locale, doc.path, title, description),
  };
}
