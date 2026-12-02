"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

import { localeOf } from "@/lib/i18n";
import { restoreScroll } from "@/lib/languageScroll";

/** Mantiene el lang del documento y el punto de lectura al cambiar de idioma. */
export function LanguageSync() {
  const pathname = usePathname() ?? "/";

  useLayoutEffect(() => {
    document.documentElement.lang = localeOf(pathname);
    restoreScroll(pathname);
  }, [pathname]);

  return null;
}
