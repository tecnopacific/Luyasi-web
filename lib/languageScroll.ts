// Al cambiar de idioma se conserva el punto de lectura. Los textos miden
// distinto en cada idioma, así que se guarda la sección visible y cuánto se
// había avanzado en ella, y se repone antes de pintar. (Como en yukiia-web.)

type Anchor = { path: string; index: number; ratio: number };

let pending: Anchor | null = null;

function sections() {
  return [...document.querySelectorAll<HTMLElement>("main > section, main > div, .site-footer")];
}

const probeY = () => Math.min(140, window.innerHeight / 3);

export function rememberScroll(targetHref: string) {
  pending = null;
  if (window.scrollY < 40) return;
  const y = probeY();
  const index = sections().findIndex((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= y && r.bottom > y;
  });
  const el = sections()[index];
  if (!el) return;
  const r = el.getBoundingClientRect();
  pending = { path: new URL(targetHref, window.location.href).pathname, index, ratio: (y - r.top) / r.height };
}

export function restoreScroll(pathname: string) {
  const anchor = pending;
  pending = null;
  if (!anchor || anchor.path !== pathname) return;
  const el = sections()[anchor.index];
  if (!el) return;
  const r = el.getBoundingClientRect();
  const top = window.scrollY + r.top + anchor.ratio * r.height - probeY();
  window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
}
