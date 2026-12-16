// Idiomas, como en yukiia-web: español en la raíz con sus URL publicadas e
// inglés bajo /en. Los ids de sección son los mismos en los dos idiomas.
export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

const routePairs: [es: string, en: string][] = [
  ["/", "/en"],
  ["/ayuda", "/en/help"],
  ["/soporte", "/en/support"],
  ["/privacidad", "/en/privacy"],
  ["/terminos", "/en/terms"],
  ["/eliminar-cuenta", "/en/delete-account"],
];

/** Rutas en español de todas las páginas. */
export const pages = routePairs.map(([es]) => es);

export const languagePreferenceKey = "luyasi:language";

/**
 * Script en <head>: antes de pintar, muestra la página en el idioma de quien
 * visita. Lo elegido con el selector manda sobre el idioma del navegador. A los
 * buscadores no se les redirige: cada URL conserva su idioma.
 */
export function languageRedirectScript() {
  return `(function(){try{
if(/bot|crawl|spider|slurp|facebookexternalhit|whatsapp|lighthouse|headless|preview/i.test(navigator.userAgent))return;
var path=location.pathname.replace(/[.]html$/,"").replace(/[/]+$/,"")||"/";
var pairs=${JSON.stringify(routePairs)},pair=null;
for(var i=0;i<pairs.length;i++){if(pairs[i][0]===path||pairs[i][1]===path)pair=pairs[i];}
if(!pair)return;
var current=path===pair[1]?"en":"es",want=null;
try{want=localStorage.getItem(${JSON.stringify(languagePreferenceKey)});}catch(e){}
if(want!=="es"&&want!=="en"){var lang=(navigator.languages&&navigator.languages[0])||navigator.language||"";want=/^en(-|$)/i.test(lang)?"en":"es";}
if(want===current)return;
location.replace((want==="en"?pair[1]:pair[0])+location.search+location.hash);
}catch(e){}})();`;
}

function normalize(pathname: string) {
  return pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
}

export function localeOf(pathname: string): Locale {
  const path = normalize(pathname);
  return path === "/en" || path.startsWith("/en/") ? "en" : "es";
}

/** Si la página existe en los dos idiomas. */
export function hasAlternate(pathname: string) {
  const path = normalize(pathname);
  return routePairs.some((pair) => pair.includes(path));
}

/** La misma página en el otro idioma, o su inicio si no tiene equivalente. */
export function alternatePath(pathname: string, target: Locale) {
  const path = normalize(pathname);
  const pair = routePairs.find((p) => p.includes(path)) ?? routePairs[0]!;
  return target === "es" ? pair[0] : pair[1];
}

/** Ruta de una página en un idioma, a partir de la ruta en español. */
export function localePath(locale: Locale, esPath: string) {
  if (locale === "es") return esPath;
  const [path = "/", hash] = esPath.split("#");
  const pair = routePairs.find(([es]) => es === path);
  return `${pair ? pair[1] : path}${hash ? `#${hash}` : ""}`;
}

/** Textos del encabezado, el pie y el marco de los documentos. */
export const chrome = {
  es: {
    skipLink: "Saltar al contenido",
    homeLabel: "Luyasi, inicio",
    brandNote: "Acompañante virtual con IA",
    mainNav: "Principal",
    nav: [
      ["/#como-funciona", "Cómo funciona"],
      ["/privacidad", "Privacidad"],
      ["/soporte", "Soporte"],
    ],
    help: "Ayuda",
    language: "Idioma",
    documents: "Documentos",
    updated: "Última actualización:",
    dateLocale: "es-CO",
    translationNote: "",
    links: {
      "/ayuda": "Ayuda inmediata",
      "/soporte": "Soporte",
      "/privacidad": "Privacidad",
      "/terminos": "Términos",
      "/eliminar-cuenta": "Eliminar cuenta",
    },
    footer: {
      tagline: "Un espacio para escucharte, a cualquier hora.",
      help: "Ayuda",
      legal: "Legal",
      disclaimer:
        "Luyasi es una inteligencia artificial. No es un guía religioso ni un terapeuta, y no sustituye la atención médica, psicológica ni de emergencias.",
      productBy: "Un producto de",
      social: "Luyasi en redes sociales",
    },
    notFound: {
      documentTitle: "Página no encontrada | Luyasi",
      title: "Esta página no existe",
      text: "Puede que el enlace esté mal escrito o que la página se haya movido.",
      home: "Volver al inicio",
    },
  },
  en: {
    skipLink: "Skip to content",
    homeLabel: "Luyasi, home",
    brandNote: "Virtual AI companion",
    mainNav: "Main",
    nav: [
      ["/#como-funciona", "How it works"],
      ["/privacidad", "Privacy"],
      ["/soporte", "Support"],
    ],
    help: "Help",
    language: "Language",
    documents: "Documents",
    updated: "Last updated:",
    dateLocale: "en-US",
    translationNote:
      "This English version is provided for convenience. If it differs from the Spanish version, the Spanish version prevails.",
    links: {
      "/ayuda": "Immediate help",
      "/soporte": "Support",
      "/privacidad": "Privacy",
      "/terminos": "Terms",
      "/eliminar-cuenta": "Delete account",
    },
    footer: {
      tagline: "A space to be heard, at any hour.",
      help: "Help",
      legal: "Legal",
      disclaimer:
        "Luyasi is an artificial intelligence. It is not a religious guide or a therapist, and it does not replace medical, psychological or emergency care.",
      productBy: "A product by",
      social: "Luyasi on social media",
    },
    notFound: {
      documentTitle: "Page not found | Luyasi",
      title: "This page doesn’t exist",
      text: "The link may be mistyped, or the page may have moved.",
      home: "Back to home",
    },
  },
} satisfies Record<Locale, unknown>;
