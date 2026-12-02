"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { chrome, localeOf, localePath } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

// Como en la app: nombre, aviso permanente de IA y «Ayuda» siempre visible.
// Vive en el layout común a los dos idiomas: el idioma sale de la URL.
export function SiteHeader() {
  const locale = localeOf(usePathname() ?? "/");
  const t = chrome[locale];
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href={localePath(locale, "/")} className="brand" aria-label={t.homeLabel}>
          <span className="brand-symbol">
            <Image src="/brand/luyasi-symbol.png" alt="" width={44} height={44} priority />
          </span>
          <span className="brand-text">
            <span className="brand-name">Luyasi</span>
            <span className="brand-note">{t.brandNote}</span>
          </span>
        </Link>
        <nav className="site-nav" aria-label={t.mainNav}>
          {t.nav.map(([href, label]) => (
            <Link key={href} href={localePath(locale, href!)}>
              {label}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher />
        <Link href={localePath(locale, "/ayuda")} className="help-pill">
          {t.help}
        </Link>
      </div>
    </header>
  );
}
