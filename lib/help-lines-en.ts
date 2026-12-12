// Inglés de los textos de help-lines.json, que es copia de la app y no se
// toca. Los nombres propios de las líneas se quedan en español.
const english: Record<string, string> = {
  "México": "Mexico",
  "España": "Spain",
  "Estados Unidos": "United States",
  "Emergencias": "Emergency services",
  "Línea nacional de emergencias": "National emergency number",
  "Salud mental": "Mental health",
  "Salud mental, gratuita y 24 horas, en todo el país": "Mental health, free and 24 hours a day, nationwide",
  "Salud mental, gratuita y 24 horas": "Mental health, free and 24 hours a day",
  "Ministerio de Salud, gratuita y 24 horas": "Ministry of Health, free and 24 hours a day",
  "Asistencia al suicida, CABA y Gran Buenos Aires": "Suicide support, Buenos Aires City and Greater Buenos Aires",
  "Número europeo de emergencias": "European emergency number",
  "Atención a la conducta suicida, 24 horas": "Suicide prevention, 24 hours a day",
  "Línea de emergencias": "Emergency number",
  "Ambulancia": "Ambulance",
  "SAMU, emergencias médicas": "SAMU, medical emergencies",
  "Prevención del suicidio": "Suicide prevention",
  "Ministerio de Salud, 24 horas, desde celulares": "Ministry of Health, 24 hours a day, from mobile phones",
  "Línea 988": "988 Lifeline",
  "Crisis y suicidio; marca 2 para español": "Suicide and crisis support; press 2 for Spanish",
};

export function helpLineEnglish(text: string) {
  return english[text] ?? text;
}
