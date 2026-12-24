import Link from "next/link";
import { CheckIcon, GiftIcon, IdentificationIcon, PhotoIcon, PrinterIcon } from "@heroicons/react/24/outline";
import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { lines, priceRows, rupees } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";
import { hasAlbums } from "@/lib/albums";

export const generateMetadata = () => pageMetadata("services");

// Which icon and button each service has. The words and prices come from admin.
const layout = [
  { id: "passport", icon: IdentificationIcon, action: ["How it works", "/passport-photos"] },
  { id: "prints", icon: PrinterIcon, action: ["Order prints", "/printing#photos"] },
  { id: "cups", icon: GiftIcon, action: ["Order cups", "/printing#cups"] },
  { id: "frames", icon: PhotoIcon, action: ["Browse frames", "/store"] },
];

export default async function ServicesPage() {
  const content = await getContent("services");
  const prices = await getContent("prices");
  const { albumsTitle, albumsLead } = await getContent("pages");
  const albums = await hasAlbums();
  const rows = {
    passport: [["Passport photo with acknowledgement note", rupees(prices.passport)]],
    prints: priceRows(prices.photos),
    cups: priceRows(prices.cups),
    frames: priceRows(prices.frames),
  };
  const services = layout.map((item) => ({
    ...item,
    name: content[`${item.id}Name`],
    text: content[`${item.id}Text`],
    photo: content[`${item.id}Photo`],
    prices: rows[item.id],
    points: [
      ...lines(content[`${item.id}Points`]),
      // Frame timing and delivery are kept with the frame prices
      ...(item.id === "frames" ? [`Ready in ${prices.frameLeadTime}`, prices.frameDelivery].filter(Boolean) : []),
    ],
  }));
  return (
    <>
      <PageIntro title={content.title} lead={content.lead} />

      <nav aria-label="Services on this page" className="container-page flex flex-wrap gap-3 pt-8">
        {services.map(({ id, name }) => (
          <a key={id} href={`#${id}`} className="btn-secondary min-h-11">{name}</a>
        ))}
      </nav>

      <div className="container-page divide-y divide-gray-200">
        {services.map(({ id, name, icon: Icon, text, points, photo, prices, action: [label, href] }) => (
          <section key={id} id={id} className="scroll-mt-24 grid gap-8 py-12 md:grid-cols-2 md:gap-12">
            <div>
              <Icon className="h-8 w-8 text-accent" />
              <h2 className="title-section mt-3">{name}</h2>
              <p className="text-lead mt-3">{text}</p>
              <ul className="mt-5 space-y-2 text-gray-700">
                {points.map((point, i) => (
                  <li key={i} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{point}
                  </li>
                ))}
              </ul>
              <Link href={href} className="btn-primary mt-6 min-h-11 px-6">{label}</Link>
            </div>
            <div className="space-y-4">
              <ServiceImage photo={photo} />
              <div className="card">
                <h3 className="title-card">Prices</h3>
                <PriceTable rows={prices} className="mt-3" />
              </div>
            </div>
          </section>
        ))}
      </div>

      {albums && (
        <section className="container-page section-compact flex flex-col gap-4 border-t border-gray-200 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="title-section">{albumsTitle}</h2>
            <p className="text-lead mt-2">{albumsLead}</p>
          </div>
          <Link href="/albums" className="btn-primary min-h-11 shrink-0 px-6">See our albums</Link>
        </section>
      )}

      <section className="bg-gray-100">
        <div className="container-page section-compact">
          <h2 className="title-section">{content.stepsTitle}</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {content.steps.map(({ title, body }, index) => (
              <li key={index} className="card">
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
