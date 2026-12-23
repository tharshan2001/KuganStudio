import { studio } from "@/lib/studio";
import PageIntro from "@/components/PageIntro";
import ContactDetails from "@/components/site/ContactDetails";
import EnquiryForm from "@/components/site/EnquiryForm";
import StudioMap from "@/components/site/StudioMap";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageIntro title="Contact us" lead={studio.whatsapp ? "Call, message or visit the studio." : "Visit us at the studio."} />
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
