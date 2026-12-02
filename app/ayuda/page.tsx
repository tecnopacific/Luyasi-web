import { DocPage } from "@/components/DocPage";
import { helpCopy } from "@/lib/content/help";
import { docMetadata } from "@/lib/metadata";

export const metadata = docMetadata(helpCopy, "es");

export default function HelpPage() {
  return <DocPage doc={helpCopy} locale="es" />;
}
