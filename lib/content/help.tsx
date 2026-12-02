import { HelpLines } from "@/components/HelpLines";
import type { DocCopy } from "./types";

// PENDIENTE: los textos de apoyo de esta página forman parte del protocolo de
// protección y requieren la aprobación del especialista en salud mental, en
// los dos idiomas.
function Spanish() {
  return (
    <>
      <HelpLines locale="es" />
      <h2 style={{ marginTop: 48 }}>Mientras tanto</h2>
      <ul>
        <li>Si puedes, busca a una persona de confianza y dile cómo estás.</li>
        <li>Si hay peligro inmediato, ve al servicio de urgencias más cercano.</li>
        <li>Si llamas por otra persona, quédate con ella hasta que llegue la ayuda.</li>
      </ul>
    </>
  );
}

function English() {
  return (
    <>
      <HelpLines locale="en" />
      <h2 style={{ marginTop: 48 }}>In the meantime</h2>
      <ul>
        <li>If you can, find someone you trust and tell them how you are.</li>
        <li>If there is immediate danger, go to the nearest emergency room.</li>
        <li>If you are calling for someone else, stay with them until help arrives.</li>
      </ul>
    </>
  );
}

export const helpCopy: DocCopy = {
  path: "/ayuda",
  es: {
    title: "Ayuda inmediata",
    description: "Líneas de emergencia y de apoyo en crisis en Colombia, México, España, Argentina, Chile y Estados Unidos.",
    heading: "Si estás en peligro, pide ayuda ahora",
    summary: "Si tú o alguien más corre peligro, llama a emergencias o a una línea de apoyo de tu país. Luyasi es una IA y no sustituye la atención médica, psicológica ni de emergencias.",
    Body: Spanish,
  },
  en: {
    title: "Immediate help",
    description: "Emergency and crisis support lines in Colombia, Mexico, Spain, Argentina, Chile and the United States.",
    heading: "If you’re in danger, get help now",
    summary:
      "If you or someone else is at risk, call emergency services or a support line in your country. Luyasi is an AI and does not replace medical, psychological or emergency care.",
    Body: English,
  },
};
