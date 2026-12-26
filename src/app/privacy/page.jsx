import LegalPage from "@/components/site/LegalPage";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("privacy");

export default async function PrivacyPage() {
  const content = await getContent("legal");

  return <LegalPage title={content.privacyTitle} lead={content.privacyLead} sections={content.privacy} />;
}
