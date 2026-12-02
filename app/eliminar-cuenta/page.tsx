import { DocPage } from "@/components/DocPage";
import { deleteAccountCopy } from "@/lib/content/delete-account";
import { docMetadata } from "@/lib/metadata";

export const metadata = docMetadata(deleteAccountCopy, "es");

export default function DeleteAccountPage() {
  return <DocPage doc={deleteAccountCopy} locale="es" />;
}
