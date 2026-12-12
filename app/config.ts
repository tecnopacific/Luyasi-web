// Valores públicos centralizados.
export const site = {
  name: "Luyasi",
  // Registrado en Route 53 el 2026-11-23.
  domain: "https://luyasi.com",
  // Reciben en SES y se reenvían al equipo (Luyasi-App: docs/correo.md).
  supportEmail: "soporte@luyasi.com",
  privacyEmail: "privacidad@luyasi.com",
  // Luyasi es un producto de TecnoPacific, como Yukiia. Datos tomados de
  // tecnopacifc-web (nosotros y contacto). Como en Yukiia: la sede (ciudad),
  // sin dirección de la calle ni un NIT sin verificar.
  operator: {
    name: "TecnoPacific",
    legalName: "TecnoPacific Ingeniería S.A.S.",
    website: "https://www.tecnopacific.com/",
    location: "Buenaventura, Valle del Cauca, Colombia",
  },
  legalUpdated: "2026-12-12",
  appStoreUrl: "",
  playStoreUrl: "",
} as const;
