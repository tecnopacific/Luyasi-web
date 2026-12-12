"use client";

import { useState } from "react";

import { helpLineEnglish } from "@/lib/help-lines-en";
import catalog from "@/lib/help-lines.json";
import type { Locale } from "@/lib/i18n";

type Line = { name: string; number: string; detail: string; dial?: string };

// Copia de backend/src/help/lines.json del repo de la app: la misma lista que
// muestra la app. Mantenerlas iguales.
const countries = catalog.countries;

const copy = {
  es: {
    country: "Tu país",
    note: "Números verificados en fuentes oficiales en diciembre de 2026. Si una línea no responde, llama a emergencias.",
  },
  en: {
    country: "Your country",
    note: "Numbers verified with official sources in December 2026. If a line doesn’t answer, call emergency services.",
  },
} satisfies Record<Locale, unknown>;

function telHref(line: Line) {
  return `tel:${(line.dial ?? line.number).replace(/[^\d*+#]/g, "")}`;
}

export function HelpLines({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const t = copy[locale];
  const text = (value: string) => (locale === "en" ? helpLineEnglish(value) : value);
  const [code, setCode] = useState<string>(countries[0]!.code);
  const country = countries.find((c) => c.code === code) ?? countries[0]!;

  return (
    <div className={compact ? "help-lines help-lines-compact" : "help-lines"}>
      <fieldset className="country-picker">
        <legend>{t.country}</legend>
        {countries.map((c) => (
          <label key={c.code} className="country-option">
            <input
              type="radio"
              name={compact ? "country-compact" : "country"}
              value={c.code}
              checked={c.code === code}
              onChange={() => setCode(c.code)}
            />
            <span>{text(c.name)}</span>
          </label>
        ))}
      </fieldset>

      <ul className="call-list" aria-live="polite">
        {[country.emergency, ...country.lines].map((line: Line, i) => (
          <li key={line.name + line.number}>
            <a className={i === 0 ? "call call-primary" : "call"} href={telHref(line)}>
              <span className="call-name">{text(line.name)}</span>
              <span className="call-number">{text(line.number)}</span>
              <span className="call-detail">{text(line.detail)}</span>
            </a>
          </li>
        ))}
      </ul>
      {!catalog.verified ? (
        <p className="help-note">{t.note}</p>
      ) : null}
    </div>
  );
}
