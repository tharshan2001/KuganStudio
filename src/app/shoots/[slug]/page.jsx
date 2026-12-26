import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import BookingBand from "@/components/site/BookingBand";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, preview, service } from "@/lib/seo";
import { slugify } from "@/lib/slug";
import { lines } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

async function find(params) {
  const slug = decodeURIComponent((await params).slug);
  const { items } = await getContent("shoots");
  const shoot = items.find((item) => slugify(item.name) === slug);
  return shoot && { shoot, path: `/shoots/${slug}`, others: items.filter((item) => item !== shoot) };
}

export async function generateMetadata({ params }) {
  const found = await find(params);
  if (!found) return { title: "Shoot not found" };
  const business = await getContent("business");
  const { name, text, image } = found.shoot;
  return {
    title: `${name}: photography in ${business.town}`,
    description: text,
    openGraph: preview(business, image.src),
  };
}

export default async function ShootPage({ params }) {
  const found = await find(params);
  if (!found) notFound();
  const { shoot: { name, text, details, image }, path, others } = found;
  const business = await getContent("business");
  const packages = await getContent("packages");
  const faq = await getContent("faq");
  const gallery = await getContent("gallery");
  // Gallery photos whose category is part of this shoot's name: "Baby" for "Baby shoots"
  const work = gallery.items.filter((photo) => name.toLowerCase().includes(photo.category.toLowerCase())).slice(0, 6);
  const questions = faq.groups.find(({ group }) => /book/i.test(group))?.items ?? [];

  return (
    <>
      <JsonLd data={service(business, { name, description: text, path, image: image.src })} />
      <JsonLd data={breadcrumbs([["Photo shoots", "/shoots"], [name, path]])} />
      <PageIntro title={name} lead={text} back={<Link href="/shoots" className="link mb-3 inline-flex min-h-11 items-center text-sm">← All shoots</Link>} />

      <div className="container-page grid gap-10 section-compact md:grid-cols-2">
        <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
          <Image src={image.src} alt={`${name} photographed by ${business.name}`} fill priority sizes="(min-width: 768px) 50vw, 100vw" style={{ objectPosition: `${image.x}% ${image.y}%` }} className="object-cover" />
        </div>
        <div>
          {details && lines(details).map((line, i) => <p key={i} className="mb-4 leading-relaxed text-gray-700">{line}</p>)}
          <h2 className="title-card">Packages</h2>
          <ul className="mt-3 divide-y border-y">
            {packages.items.map((item) => (
              <li key={item.name} className="flex justify-between gap-6 py-3 text-sm"><span>{item.name}</span><span className="font-medium">{item.price}</span></li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-gray-600">{packages.lead} <Link href="/packages" className="link">What each includes</Link></p>
          <Link href={`/book?service=${encodeURIComponent(name)}`} className="btn-primary mt-6 min-h-11 px-6">Book this shoot</Link>
        </div>
      </div>

      {work.length > 0 && (
        <section className="container-page pb-12">
          <h2 className="title-section mb-8">Our work</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {work.map((photo, i) => (
              <div key={i} className="relative aspect-[3/2] overflow-hidden rounded-xl">
                <Image src={photo.image.src} alt={photo.image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" style={{ objectPosition: `${photo.image.x}% ${photo.image.y}%` }} className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="container-page pb-16">
        {questions.length > 0 && (
          <>
            <h2 className="title-section">Booking questions</h2>
            <dl className="mt-6 grid gap-6 md:grid-cols-2">
              {questions.map(({ question, answer }) => (
                <div key={question}><dt className="font-medium">{question}</dt><dd className="mt-1 text-gray-600">{answer}</dd></div>
              ))}
            </dl>
          </>
        )}
        <nav aria-label="Other shoots" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {others.map((other) => <Link key={other.name} href={`/shoots/${slugify(other.name)}`} className="link">{other.name}</Link>)}
        </nav>
      </section>
      <BookingBand />
    </>
  );
}
