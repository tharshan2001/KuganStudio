import Link from "next/link";
import { CheckIcon, GiftIcon, IdentificationIcon, PhotoIcon, PrinterIcon } from "@heroicons/react/24/outline";
import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { frameOrder, printing } from "@/lib/studio";

export const metadata = { title: "Services" };

const [photos, cups] = printing;
const frameRows = frameOrder.sizePrices.map(({ size, price }) => [size, `Rs. ${price.toLocaleString("en-LK")}`]);

const services = [
  {
    id: "passport",
    name: "Passport photos",
    icon: IdentificationIcon,
    text: "The digital studio photo for your Sri Lankan passport application.",
    points: ["Walk in during opening hours", "Sent online to Immigration, with no print to carry", "You get the Studio Acknowledgement Note", "Valid for six months"],
    action: ["What to bring and fees", "/passport-photos"],
  },
  {
    id: "prints",
    name: "Photo printing",
    icon: PrinterIcon,
    text: photos.text,
    points: ["Small prints often ready the same day", "Old photos repaired where possible", "Bring a phone, pen drive or the original"],
    prices: photos.prices,
    action: ["Order prints", "/printing#photos"],
  },
  {
    id: "cups",
    name: "Cup printing",
    icon: GiftIcon,
    text: cups.text,
    points: ["You approve a preview first", "Ready in 2 to 5 working days"],
    prices: cups.prices,
    action: ["Order cups", "/printing#cups"],
  },
  {
    id: "frames",
    name: "Photo frames",
    icon: PhotoIcon,
    text: "Your photo printed and fitted into a frame at the studio.",
    points: ["You approve a preview first", `Ready in ${frameOrder.leadTime}`, frameOrder.delivery],
    prices: frameRows,
    action: ["Browse frames", "/store"],
  },
];

const steps = [
  ["Bring your photo", "On a phone, a pen drive or as the original print, and tell us the size."],
  ["Check the preview", "For frames and cups we show you first, and start only when you approve."],
  ["Pay and collect", "Half in advance by cash or bank transfer, the rest when you collect."],
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Services" lead="Passport photos, printing and frames, done at the studio." />

      <nav aria-label="Services on this page" className="container-page flex flex-wrap gap-3 pt-8">
        {services.map(({ id, name }) => (
          <a key={id} href={`#${id}`} className="btn-secondary min-h-11">{name}</a>
        ))}
      </nav>

      <div className="container-page divide-y divide-gray-200">
        {services.map(({ id, name, icon: Icon, text, points, prices, action: [label, href] }) => (
          <section key={id} id={id} className="scroll-mt-24 grid gap-8 py-12 md:grid-cols-2 md:gap-12">
            <div>
              <Icon className="h-8 w-8 text-accent" />
              <h2 className="title-section mt-3">{name}</h2>
              <p className="text-lead mt-3">{text}</p>
              <ul className="mt-5 space-y-2 text-gray-700">
                {points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{point}
                  </li>
                ))}
              </ul>
              <Link href={href} className="btn-primary mt-6 min-h-11 px-6">{label}</Link>
            </div>
            <div className="space-y-4">
              <ServiceImage id={id} />
              <div className="card">
                <h3 className="title-card">{prices ? "Prices" : "Government fee"}</h3>
                {prices ? (
                  <PriceTable rows={prices} className="mt-3" />
                ) : (
                  <>
                    <PriceTable rows={[["10-year passport, normal", "Rs. 10,000"], ["10-year passport, urgent", "Rs. 20,000"]]} className="mt-3" />
                    <p className="note mt-3">Paid to the Department of Immigration, not to us; under-16 fees are lower. Ask us for the photo price.</p>
                  </>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-gray-100">
        <div className="container-page section-compact">
          <h2 className="title-section">How ordering works</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map(([title, body], index) => (
              <li key={title} className="card">
                <p className="eyebrow">Step {index + 1}</p>
                <h3 className="title-card mt-2">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/faq" className="link">Common questions</Link>
            <Link href="/contact" className="link">Visit or contact us</Link>
            <Link href="/shoots" className="link">Looking for a photographer?</Link>
          </p>
        </div>
      </section>
    </>
  );
}
