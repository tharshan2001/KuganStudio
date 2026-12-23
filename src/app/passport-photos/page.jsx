import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { passportPhoto, whatsappHref } from "@/lib/studio";

export const metadata = {
  title: "Passport Photos",
  description: "Digital studio photos and the Studio Acknowledgement Note for Sri Lankan passport applications.",
};

const steps = [
  "Walk in during opening hours and we take your digital photo.",
  "We send the photo online to the Department of Immigration and give you the Studio Acknowledgement Note.",
  "Take the note with you when you apply for your passport. No printed photo is needed.",
];

export default function PassportPhotosPage() {
  return (
    <>
      <PageIntro title="Passport photos" lead="We take your photo and give you the Studio Acknowledgement Note. It is valid for 6 months, so come close to when you will apply." />
      <div className="container-page space-y-10 section-compact">
        <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="title-section mb-6">How it works</h2>
            <ol className="list-decimal space-y-2 pl-5 text-gray-700">
              {steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <div className="card mt-8">
              <h3 className="title-card">Our price</h3>
              <PriceTable rows={[["Passport photo with acknowledgement note", passportPhoto.price]]} className="mt-3" />
              <p className="note mt-3">
                We charge only for the photo. We do not handle the passport application or your documents. For
                passport fees and what to take, see the{" "}
                <a href={passportPhoto.officialUrl} target="_blank" rel="noopener noreferrer" className="link">Department of Immigration and Emigration</a>.
              </p>
            </div>
          </div>
          <ServiceImage id="passport" priority />
        </div>
        <a href={whatsappHref("Hello, I need a passport photo.")} className="btn-primary min-h-11 px-6">Ask about photo times</a>
      </div>
    </>
  );
}
