import LegalPage from "@/components/site/LegalPage";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("terms");

export default async function TermsPage() {
  const content = await getContent("legal");

  return <LegalPage title={content.termsTitle} lead={content.termsLead} sections={content.terms} />;
}
