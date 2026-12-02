import type { Metadata } from "next";

import { HomePage } from "@/components/HomePage";
import { homeCopy } from "@/lib/content/home";
import { alternates, openGraph } from "@/lib/metadata";

const { title, description } = homeCopy.es;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: alternates("es", "/"),
  openGraph: openGraph("es", "/", title, description),
};

export default function Home() {
  return <HomePage locale="es" />;
}
