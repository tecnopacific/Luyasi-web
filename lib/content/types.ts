import type { Locale } from "@/lib/i18n";

/** Un documento (legal, soporte, ayuda) en los dos idiomas. */
export type DocCopy = {
  /** Ruta en español; la inglesa sale de `routePairs`. */
  path: string;
  updated?: string;
} & Record<
  Locale,
  {
    /** Título de la pestaña y de los buscadores. */
    title: string;
    description: string;
    heading: string;
    summary: string;
    Body: () => React.ReactNode;
  }
>;
