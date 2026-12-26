import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { whatsappHref } from "@/lib/studio";
import { lines, rupees } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("passport");

export default async function PassportPhotosPage() {
  const studio = await getContent("business");
  const services = await getContent("services");
  const prices = await getContent("prices");

  return (
    <>
      <PageIntro title={services.passportTitle} lead={services.passportLead} />
      <div className="container-page space-y-10 section-compact">
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="title-section mb-6">{services.passportStepsTitle}</h2>
            <ol className="list-decimal space-y-2 pl-5 text-gray-700">
              {lines(services.passportSteps).map((step, i) => <li key={i}>{step}</li>)}
            </ol>
            <div className="card mt-8">
              <h3 className="title-card">{services.passportPriceTitle}</h3>
              <PriceTable rows={[["Passport photo with acknowledgement note", rupees(prices.passport)]]} className="mt-3" />
              <p className="note mt-3">
                {services.passportNote} For passport fees and what to take, see the{" "}
                <a href={services.passportUrl} target="_blank" rel="noopener noreferrer" className="link">Department of Immigration and Emigration</a>.
              </p>
            </div>
          </div>
          <ServiceImage photo={services.passportPhoto} priority />
        </div>
        <a href={whatsappHref("Hello, I need a passport photo.", studio.whatsapp)} className="btn-primary min-h-11 px-6">Ask about photo times</a>
      </div>
    </>
  );
}
