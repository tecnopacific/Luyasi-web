"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { site } from "@/app/config";
import { chrome, localeOf, localePath } from "@/lib/i18n";
import { AbrazoMark, LEFT_ARC, RIGHT_ARC } from "./Abrazo";
import { SocialLinks } from "./SocialLinks";
import { StoreLinks } from "./StoreLinks";

// El abrazo del inicio vuelve al final: los dos arcos, en el tono del fondo,
// cierran la página.
export function SiteFooter() {
  const locale = localeOf(usePathname() ?? "/");
  const t = chrome[locale];
  const groups = [
    { title: t.footer.help, paths: ["/ayuda", "/soporte"], email: site.supportEmail },
    { title: t.footer.legal, paths: ["/privacidad", "/terminos", "/eliminar-cuenta"] },
  ] satisfies { title: string; paths: (keyof typeof t.links)[]; email?: string }[];
  const year = new Date(site.legalUpdated).getUTCFullYear();
  return (
    <footer className="site-footer">
      <svg className="footer-arcs" viewBox="300 185 655 640" aria-hidden="true">
        <path d={LEFT_ARC} />
        <path d={RIGHT_ARC} />
      </svg>
      <div className="site-footer-inner">
        <div className="footer-brand">
          <Link href={localePath(locale, "/")} className="footer-wordmark" aria-label={t.homeLabel}>
            <AbrazoMark size={52} />
            <span>Luyasi</span>
          </Link>
          <p className="footer-tagline">{t.footer.tagline}</p>
          <StoreLinks locale={locale} height={44} className="footer-stores" />
          <SocialLinks label={t.footer.social} on={locale === "en" ? "on" : "en"} />
        </div>

        {groups.map((group) => (
          <nav key={group.title} className="footer-group" aria-label={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.paths.map((path) => (
                <li key={path}>
                  <Link href={localePath(locale, path)}>{t.links[path]}</Link>
                </li>
              ))}
              {group.email ? (
                <li>
                  <a href={`mailto:${group.email}`}>{group.email}</a>
                </li>
              ) : null}
            </ul>
          </nav>
        ))}

        <div className="footer-base">
          <p>{t.footer.disclaimer}</p>
          <p>
            © {year} Luyasi. {t.footer.productBy} <a href={site.operator.website}>{site.operator.name}</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
