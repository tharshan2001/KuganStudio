import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { whatsappHref } from "@/lib/studio";
import { priceRows } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("printing");

export default async function PrintingPage() {
  const studio = await getContent("business");
  const services = await getContent("services");
  const prices = await getContent("prices");
  const sections = [["photos", "prints"], ["cups", "cups"]].map(([id, key]) => ({
    id,
    title: services[`${key}Name`],
    text: services[`${key}Text`],
    photo: services[`${key}Photo`],
    rows: priceRows(prices[id]),
  }));
  const automatic = studio.whatsapp ? "Send us your photos and collect them from the studio." : "Bring us your photos and collect your order from the studio.";

  return (
    <>
      <PageIntro title={services.printingTitle} lead={services.printingLead || automatic} />
      <div className="container-page space-y-14 section-compact">
        {sections.map(({ id, title, text, photo, rows }) => (
          <section key={id} id={id} className="scroll-mt-24 grid gap-8 md:grid-cols-2 md:gap-12">
            <ServiceImage photo={photo} priority={id === "photos"} className="self-start rounded-xl" />
            <div>
              <h2 className="title-section">{title}</h2>
              <p className="text-lead mt-3">{text}</p>
              <PriceTable rows={rows} className="mt-4" />
              <a href={whatsappHref(`Hello, I would like to order: ${title}.`, studio.whatsapp)} className="btn-primary mt-6 min-h-11 px-6">{studio.whatsapp ? "Order on WhatsApp" : "Contact us to order"}</a>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
