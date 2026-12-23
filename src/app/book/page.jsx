import PageIntro from "@/components/PageIntro";
import EnquiryForm from "@/components/site/EnquiryForm";
import { packages, services, studio } from "@/lib/studio";

export const metadata = { title: "Book a date" };

export default async function BookPage({ searchParams }) {
  const query = await searchParams;
  // Only accept names that exist, since these come from the address bar
  const service = services.find((item) => item.name === query.service)?.name ?? "";
  const chosen = packages.find((item) => item.name === query.package)?.name;

  return (
    <>
      <PageIntro title="Book a date" lead={studio.whatsapp ? "Send us the details and we will reply to confirm." : "Fill in the details and bring them to the studio to confirm your date."} />
      <div className="container-page max-w-3xl section-compact">
        <EnquiryForm booking defaultService={service} note={chosen ? `I am interested in the ${chosen} package.` : ""} />
      </div>
    </>
  );
}
