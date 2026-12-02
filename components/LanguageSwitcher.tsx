"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { alternatePath, chrome, hasAlternate, languagePreferenceKey, localeOf, type Locale } from "@/lib/i18n";
import { rememberScroll } from "@/lib/languageScroll";

const options: { locale: Locale; short: string; name: string }[] = [
  { locale: "es", short: "ES", name: "Español" },
  { locale: "en", short: "EN", name: "English" },
];

export function LanguageSwitcher() {
  const pathname = usePathname() ?? "/";
  const current = localeOf(pathname);

  return (
    <nav className="lang-switch" aria-label={chrome[current].language}>
      {options.map(({ locale, short, name }) =>
        locale === current ? (
          <span key={locale} aria-current="true" lang={locale} title={name}>
            {short}
          </span>
        ) : (
          <Link
            key={locale}
            href={alternatePath(pathname, locale)}
            scroll={!hasAlternate(pathname)}
            onClick={(event) => {
              try {
                // Lo elegido a mano manda sobre el idioma del navegador.
                localStorage.setItem(languagePreferenceKey, locale);
              } catch {
                // Sin almacenamiento, la elección no se recuerda.
              }
              if (hasAlternate(pathname)) rememberScroll(event.currentTarget.href);
            }}
            hrefLang={locale}
            lang={locale}
            aria-label={name}
            title={name}
          >
            {short}
          </Link>
        ),
      )}
    </nav>
  );
}
