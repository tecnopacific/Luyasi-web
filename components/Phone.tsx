import Image from "next/image";

// Capturas reales de la app (390 × 844 puntos), generadas desde su código.
// Al cambiarlas, subir SHOTS para que los navegadores no muestren las viejas
// (las imágenes se guardan un día en el navegador).
const SHOTS = "2026-12-12";

export function Phone({ shot, alt, priority = false }: { shot: string; alt: string; priority?: boolean }) {
  return (
    <span className="phone">
      <span className="phone-screen">
        <Image src={`/app/${shot}.png?v=${SHOTS}`} alt={alt} width={780} height={1688} priority={priority} />
      </span>
    </span>
  );
}
