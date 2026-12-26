import Link from "next/link";
import { CheckIcon } from "@heroicons/react/24/outline";
import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import PriceTable from "@/components/ui/PriceTable";
import { getServices } from "@/lib/services";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("services");

export default async function ServicesPage() {
  const { content, services } = await getServices();
  return (
    <>
      <PageIntro title={content.title} lead={content.lead} />

      <nav aria-label="Services on this page" className="container-page flex flex-wrap gap-3 pt-8">
        {services.map(({ id, name }) => (
          <a key={id} href={`#${id}`} className="btn-secondary min-h-11">{name}</a>
        ))}
      </nav>

      <div className="container-page divide-y divide-gray-200">
        {services.map(({ id, name, icon: Icon, text, points, photo, prices, page, action: [label, href] }) => (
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
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link href={href} className="btn-primary min-h-11 px-6">{label}</Link>
                {page !== href && <Link href={page} className="link inline-flex min-h-11 items-center text-sm">More about {name.toLowerCase()}</Link>}
              </div>
            </div>
            <div className="space-y-4">
              <ServiceImage photo={photo} />
              <div className="card">
                <h3 className="title-card">Prices</h3>
                {prices.length ? <PriceTable rows={prices} className="mt-3" /> : <p className="mt-3 text-gray-600">Ask at the studio for a price.</p>}
              </div>
            </div>
          </section>
        ))}
      </div>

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
