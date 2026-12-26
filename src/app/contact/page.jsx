import { getContent } from "@/lib/content/store";
import PageIntro from "@/components/PageIntro";
import ContactDetails from "@/components/site/ContactDetails";
import EnquiryForm from "@/components/site/EnquiryForm";
import StudioMap from "@/components/site/StudioMap";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("contact");

export default async function ContactPage() {
  const studio = await getContent("business");
  const { contactTitle, contactLead } = await getContent("pages");
  const automatic = studio.whatsapp ? "Call, message or visit the studio." : "Visit us at the studio.";

  return (
    <>
      <PageIntro title={contactTitle} lead={contactLead || automatic} />
      <div className="container-page grid gap-10 section-compact md:grid-cols-2">
        <ContactDetails />
        <EnquiryForm />
        <div className="md:col-span-2">
          <StudioMap />
        </div>
      </div>
    </>
  );
}
