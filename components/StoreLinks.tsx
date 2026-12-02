import { site } from "@/app/config";
import type { Locale } from "@/lib/i18n";

// Insignias oficiales de Apple y Google, en cada idioma. Se muestran siempre,
// como las verá la persona; mientras la ficha no exista, la insignia no
// enlaza a ninguna parte.
const apple = { key: "apple", ratio: 119.664 / 40, href: site.appStoreUrl };
const google = { key: "google", ratio: 646 / 192, href: site.playStoreUrl };
const stores = {
  es: [
    { ...apple, src: "/stores/app-store.svg", label: "Descargar en el App Store" },
    { ...google, src: "/stores/google-play.png", label: "Disponible en Google Play" },
  ],
  en: [
    { ...apple, src: "/stores/app-store-en.svg", label: "Download on the App Store" },
    { ...google, src: "/stores/google-play-en.png", ratio: 564 / 168, label: "Get it on Google Play" },
  ],
} satisfies Record<Locale, unknown>;

export function StoreLinks({
  locale,
  height = 48,
  className = "",
}: {
  locale: Locale;
  height?: number;
  className?: string;
}) {
  return (
    <p className={`store-badges ${className}`.trim()}>
      {stores[locale].map((s) => {
        // eslint-disable-next-line @next/next/no-img-element
        const badge = <img src={s.src} alt={s.label} width={Math.round(height * s.ratio)} height={height} />;
        return s.href ? (
          <a key={s.key} href={s.href}>
            {badge}
          </a>
        ) : (
          <span key={s.key}>{badge}</span>
        );
      })}
    </p>
  );
}
