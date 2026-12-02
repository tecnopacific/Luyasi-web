import { DocPage } from "@/components/DocPage";
import { privacyCopy } from "@/lib/content/privacy";
import { docMetadata } from "@/lib/metadata";

export const metadata = docMetadata(privacyCopy, "es");

export default function PrivacyPage() {
  return <DocPage doc={privacyCopy} locale="es" />;
}
