// Inglés de los textos de help-lines.json, que es copia de la app y no se
// toca. Los nombres propios de las líneas se quedan en español.
const english: Record<string, string> = {
  "México": "Mexico",
  "España": "Spain",
  "Estados Unidos": "United States",
  "Emergencias": "Emergency services",
  "Línea nacional de emergencias": "National emergency number",
  "Salud mental": "Mental health",
  "192 opción 4": "192, option 4",
  "Ministerio de Salud y Protección Social": "Ministry of Health and Social Protection",
  "Escucha y orientación en Bogotá": "Listening and guidance in Bogotá",
  "Atención las 24 horas, gratuita": "Free, 24 hours a day",
  "Número europeo de emergencias": "European emergency number",
  "Atención a la conducta suicida, 24 horas": "Suicide prevention, 24 hours a day",
  "Línea de emergencias": "Emergency number",
  "Línea nacional gratuita": "Free national line",
  "CABA y Gran Buenos Aires": "Buenos Aires City and Greater Buenos Aires",
  "Ambulancia": "Ambulance",
  "SAMU, emergencias médicas": "SAMU, medical emergencies",
  "Prevención del suicidio": "Suicide prevention",
  "Ministerio de Salud, 24 horas": "Ministry of Health, 24 hours a day",
  "Línea 988": "988 Lifeline",
  "Crisis y suicidio, opción en español": "Suicide and crisis support, with a Spanish option",
};

export function helpLineEnglish(text: string) {
  return english[text] ?? text;
}
