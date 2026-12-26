import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon } from "@heroicons/react/24/outline";
import PageIntro from "@/components/PageIntro";
import ServiceImage from "@/components/site/ServiceImage";
import AlbumCards from "@/components/site/AlbumCards";
import PriceTable from "@/components/ui/PriceTable";
import JsonLd from "@/components/seo/JsonLd";
import { latestAlbums } from "@/lib/albums";
import { breadcrumbs, preview, service } from "@/lib/seo";
import { getServices, SERVICE_PAGES } from "@/lib/services";
import { getContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

async function find(params) {
  const { slug } = await params;
  if (!SERVICE_PAGES.includes(slug)) return null;
  const { content, services } = await getServices();
  return { content, services, item: services.find(({ id }) => id === slug) };
}

export async function generateMetadata({ params }) {
  const found = await find(params);
  if (!found) return { title: "Service not found" };
  const business = await getContent("business");
  return {
    title: `${found.item.name} in ${business.town}`,
    description: found.item.text,
    openGraph: preview(business, found.item.photo.src),
  };
}

export default async function ServicePage({ params }) {
  const found = await find(params);
  if (!found) notFound();
  const { content, services, item } = found;
  const business = await getContent("business");
  const { id, name, text, points, photo, prices, page, action: [label, href] } = item;
  const albums = id === "albums" ? await latestAlbums(3) : [];

  return (
    <>
      <JsonLd data={service(business, { name, description: text, path: page, image: photo.src })} />
      <JsonLd data={breadcrumbs([["Services", "/services"], [name, page]])} />
      <PageIntro title={name} lead={text} back={<Link href="/services" className="link mb-3 inline-flex min-h-11 items-center text-sm">← All services</Link>} />

      <div className="container-page grid gap-10 section-compact md:grid-cols-2">
        <div>
          <ul className="space-y-2 text-gray-700">
            {points.map((point, i) => (
              <li key={i} className="flex gap-2"><CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{point}</li>
            ))}
          </ul>
          <Link href={href} className="btn-primary mt-6 min-h-11 px-6">{label}</Link>
          <h2 className="title-card mt-10">{name} prices</h2>
          {prices.length ? <PriceTable rows={prices} className="mt-3" /> : <p className="mt-3 text-gray-600">Ask at the studio for a price.</p>}
        </div>
        <ServiceImage photo={photo} priority className="self-start rounded-xl" />
      </div>

      {albums.length > 0 && (
        <section className="container-page section-compact">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4">
            <h2 className="title-section">Recent albums</h2>
            <Link href="/albums" className="link inline-flex min-h-11 items-center">View all albums →</Link>
          </div>
          <AlbumCards albums={albums} />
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
          <nav aria-label="Other services" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {services.filter(({ id }) => id !== item.id).map((other) => <Link key={other.id} href={other.page} className="link">{other.name}</Link>)}
            <Link href="/faq" className="link">Common questions</Link>
          </nav>
        </div>
      </section>
    </>
  );
}
