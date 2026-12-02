import type { Metadata } from "next";

import { HomePage } from "@/components/HomePage";
import { homeCopy } from "@/lib/content/home";
import { alternates, openGraph } from "@/lib/metadata";

const { title, description } = homeCopy.en;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: alternates("en", "/"),
  openGraph: openGraph("en", "/", title, description),
};

export default function Home() {
  return <HomePage locale="en" />;
}
