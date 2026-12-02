"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { chrome, localeOf, localePath } from "@/lib/i18n";
import { AbrazoMark } from "./Abrazo";

// La exportación tiene una sola 404: el idioma sale de la URL pedida.
export function NotFoundView() {
  const locale = localeOf(usePathname() ?? "/");
  const t = chrome[locale].notFound;

  useEffect(() => {
    document.title = t.documentTitle;
  }, [t.documentTitle]);

  return (
    <main id="contenido" className="not-found">
      <div>
        <AbrazoMark size={96} />
        <h1>{t.title}</h1>
        <p>{t.text}</p>
        <Link href={localePath(locale, "/")} className="text-link">
          {t.home}
        </Link>
      </div>
    </main>
  );
}
