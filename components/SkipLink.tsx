"use client";

import { usePathname } from "next/navigation";

import { chrome, localeOf } from "@/lib/i18n";

export function SkipLink() {
  return (
    <a className="skip-link" href="#contenido">
      {chrome[localeOf(usePathname() ?? "/")].skipLink}
    </a>
  );
}
