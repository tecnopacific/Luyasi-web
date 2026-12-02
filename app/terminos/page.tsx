import { DocPage } from "@/components/DocPage";
import { termsCopy } from "@/lib/content/terms";
import { docMetadata } from "@/lib/metadata";

export const metadata = docMetadata(termsCopy, "es");

export default function TermsPage() {
  return <DocPage doc={termsCopy} locale="es" />;
}
