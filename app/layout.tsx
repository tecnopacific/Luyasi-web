import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";

import { LanguageSync } from "@/components/LanguageSync";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkipLink } from "@/components/SkipLink";
import { homeCopy } from "@/lib/content/home";
import { languageRedirectScript } from "@/lib/i18n";
import { site } from "./config";
import "./globals.css";

// La misma familia que la app (SIL OFL 1.1). next/font la descarga al
// compilar y la sirve desde el propio sitio.
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-nunito",
});

const { title, description } = homeCopy.es;

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: title, template: "%s | Luyasi" },
  description,
  applicationName: "Luyasi",
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf6" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1118" },
  ],
  colorScheme: "light dark",
};

// Un solo layout para los dos idiomas: cambiar de idioma es una navegación en
// cliente. scripts/prepare-static.mjs pone lang="en" en el HTML de /en.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={nunito.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: languageRedirectScript() }} />
      </head>
      <body>
        <SkipLink />
        <SiteHeader />
        {children}
        <SiteFooter />
        <LanguageSync />
      </body>
    </html>
  );
}
