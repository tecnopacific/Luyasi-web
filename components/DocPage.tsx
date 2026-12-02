import Link from "next/link";

import type { DocCopy } from "@/lib/content/types";
import { chrome, localePath, type Locale } from "@/lib/i18n";

export function DocPage({ doc, locale }: { doc: DocCopy; locale: Locale }) {
  const t = chrome[locale];
  const { heading, summary, Body } = doc[locale];
  return (
    <main id="contenido">
      <div className="doc-hero">
        <div className="doc-hero-inner">
          <h1>{heading}</h1>
          <p>{summary}</p>
          {doc.updated ? (
            <p className="doc-updated">
              {t.updated}{" "}
              <time dateTime={doc.updated}>
                {new Intl.DateTimeFormat(t.dateLocale, {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                }).format(new Date(doc.updated))}
              </time>
              {t.translationNote ? (
                <>
                  <br />
                  {t.translationNote}
                </>
              ) : null}
            </p>
          ) : null}
        </div>
      </div>
      <div className="doc-layout">
        <nav className="doc-aside" aria-label={t.documents}>
          {Object.entries(t.links).map(([href, label]) => (
            <Link key={href} href={localePath(locale, href)} aria-current={href === doc.path ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <article className="doc">
          <Body />
        </article>
      </div>
    </main>
  );
}
