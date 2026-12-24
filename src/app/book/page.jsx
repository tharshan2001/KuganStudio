import PageIntro from "@/components/PageIntro";
import EnquiryForm from "@/components/site/EnquiryForm";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("book");

export default async function BookPage({ searchParams }) {
  const query = await searchParams;
  const studio = await getContent("business");
  const { bookTitle, bookLead } = await getContent("pages");
  const automatic = studio.whatsapp ? "Send us the details and we will reply to confirm." : "Fill in the details and bring them to the studio to confirm your date.";
  const shoots = (await getContent("shoots")).items.map((item) => item.name);
  const packages = (await getContent("packages")).items;
  // Only accept names that exist, since these come from the address bar
  const service = shoots.find((name) => name === query.service) ?? "";
  const chosen = packages.find((item) => item.name === query.package)?.name;

  return (
    <>
      <PageIntro title={bookTitle} lead={bookLead || automatic} />
      <div className="container-page max-w-3xl section-compact">
        <EnquiryForm booking shoots={shoots} defaultService={service} note={chosen ? `I am interested in the ${chosen} package.` : query.album ? "I am interested in an album." : ""} />
      </div>
    </>
  );
}
