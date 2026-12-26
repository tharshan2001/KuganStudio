import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import MugTryOn from "@/components/mugs/MugTryOn";
import { connectDB } from "@/lib/mongodb";
import MugModel from "@/lib/model/MugModel";
import { whatsappHref } from "@/lib/studio";
import { rupees } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, preview, product } from "@/lib/seo";

export const dynamic = "force-dynamic";

// cache: the page and its metadata share one database query
const getMug = cache(async (slug) => {
  await connectDB();
  return MugModel.findOne({ slug }).lean();
});

const describe = (mug, business) => mug.description || `${mug.name} printed with your photo at ${business.name}, ${business.town}. ${rupees(mug.price)}.`;

export async function generateMetadata({ params }) {
  const mug = await getMug((await params).slug);
  if (!mug) return { title: "Mug not found" };
  const business = await getContent("business");
  return { title: mug.name, description: describe(mug, business), openGraph: preview(business, mug.image) };
}

export default async function MugPage({ params }) {
  const mug = await getMug((await params).slug);
  if (!mug) notFound();
  const studio = await getContent("business");
  const { x, y, w, h, bend } = mug.area;

  return (
    <>
      <JsonLd data={product(studio, { name: mug.name, description: describe(mug, studio), path: `/mugs/${mug.slug}`, images: [mug.image].filter(Boolean), price: mug.price, inStock: mug.inStock })} />
      <JsonLd data={breadcrumbs([["Store", "/store"], [mug.name, `/mugs/${mug.slug}`]])} />
      <PageIntro title={mug.name} back={<Link href="/store?type=mug" className="link mb-3 inline-flex min-h-11 items-center text-sm">← All mugs</Link>} />
      <div className="container-page grid gap-10 section-compact md:grid-cols-2">
        <MugTryOn key={mug.slug} image={mug.image} area={{ x, y, w, h, bend }} name={mug.name} />
        <div>
          <p className="text-2xl font-bold">{rupees(mug.price)}</p>
          <p className={`mt-2 text-sm font-medium ${mug.inStock ? "text-green-700" : "text-red-600"}`}>{mug.inStock ? "In stock" : "Out of stock"}</p>
          {mug.description && <p className="mt-6 whitespace-pre-line leading-relaxed text-gray-700">{mug.description}</p>}
          <a href={whatsappHref(`I would like to order the ${mug.name}.`, studio.whatsapp)} className="btn-primary mt-8 min-h-11 px-6">
            {studio.whatsapp ? "Order on WhatsApp" : "Contact us to order"}
          </a>
        </div>
      </div>
    </>
  );
}
