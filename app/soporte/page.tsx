import { DocPage } from "@/components/DocPage";
import { supportCopy } from "@/lib/content/support";
import { docMetadata } from "@/lib/metadata";

export const metadata = docMetadata(supportCopy, "es");

export default function SupportPage() {
  return <DocPage doc={supportCopy} locale="es" />;
}
