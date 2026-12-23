import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { whatsappHref } from "@/lib/studio";

export const metadata = {
  title: "Passport Photos",
  description: "Digital studio photos for Sri Lankan passport applications.",
};

// Taken from immigration.gov.lk. Recheck now and then: fees change.
const checked = "23 December 2026";

const guides = [
  {
    title: "Passport",
    steps: [
      "Have your digital photo taken at an authorised studio.",
      "The studio sends the photo online and gives you a Studio Acknowledgement Note. No printed photo is needed.",
      "Fill in the application and go in person to the Head Office in Battaramulla or a Regional Office, such as Jaffna.",
      "Applicants aged 16 to 60 give fingerprints there.",
    ],
    documents: [
      "Studio Acknowledgement Note",
      "Birth certificate, original and copy",
      "National Identity Card, original and copy",
      "Current passport and a copy of its data page, if you have one",
      "Marriage certificate and copy, where needed",
      "Proof of your profession, if it is to be shown",
    ],
    extra: "Under 16: birth certificate, studio note, a parent's passport (or NIC) with copies, and the parents' consent letter. Every child needs their own passport.",
    fees: [
      ["10-year passport, normal", "Rs. 10,000"],
      ["10-year passport, urgent", "Rs. 20,000"],
      ["Under 16, 3-year, normal", "Rs. 3,000"],
      ["Under 16, 3-year, urgent", "Rs. 9,000"],
    ],
    source: ["Department of Immigration and Emigration", "https://www.immigration.gov.lk/pages_e.php?id=8"],
  },
];

export default function PassportPhotosPage() {
  return (
    <>
      <PageIntro title="Passport photos" lead="We take the digital photo your application needs. It is valid for 6 months, so take it close to when you will apply." />
      <div className="container-page space-y-14 section-compact">
        {guides.map(({ title, steps, documents, extra, fees, source }) => (
          <section key={title}>
            <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h2 className="title-section mb-6">{title}</h2>
                <ol className="list-decimal space-y-2 pl-5 text-gray-700">
                  {steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
              </div>
              <ServiceImage id="passport" priority />
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="card">
                <h3 className="title-card">What to take</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-gray-700">
                  {documents.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className="mt-4 text-sm text-gray-600">{extra}</p>
              </div>
              <div className="card">
                <h3 className="title-card">Government fees</h3>
                <PriceTable rows={fees} className="mt-3" />
                <p className="mt-4 text-sm text-gray-500">
                  Checked {checked}. Confirm with the{" "}
                  <a href={source[1]} target="_blank" rel="noopener noreferrer" className="link">{source[0]}</a>.
                </p>
              </div>
            </div>
          </section>
        ))}
        <a href={whatsappHref("Hello, I need a passport photo.")} className="btn-primary min-h-11 px-6">Ask about photo times</a>
      </div>
    </>
  );
}
