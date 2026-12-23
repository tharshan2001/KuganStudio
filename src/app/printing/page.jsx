import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { printing, studio, whatsappHref } from "@/lib/studio";

export const metadata = { title: "Photo and Cup Printing" };

export default function PrintingPage() {
  return (
    <>
      <PageIntro title="Photo and cup printing" lead={studio.whatsapp ? "Send us your photos and collect them from the studio." : "Bring us your photos and collect your order from the studio."} />
      <div className="container-page space-y-14 section-compact">
        {printing.map(({ id, title, text, prices }) => (
          <section key={id} id={id} className="scroll-mt-24 grid gap-8 md:grid-cols-2 md:gap-12">
            <ServiceImage id={id} priority={id === "photos"} className="self-start rounded-xl" />
            <div>
              <h2 className="title-section">{title}</h2>
              <p className="text-lead mt-3">{text}</p>
              <PriceTable rows={prices} className="mt-4" />
              <a href={whatsappHref(`Hello, I would like to order: ${title}.`)} className="btn-primary mt-6 min-h-11 px-6">{studio.whatsapp ? "Order on WhatsApp" : "Contact us to order"}</a>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
