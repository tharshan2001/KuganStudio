import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import PageIntro from "@/components/PageIntro";
import FrameCard from "@/components/frames/FrameCard";
import PriceTable from "@/components/ui/PriceTable";
import { whatsappHref } from "@/lib/studio";
import { priceRows, rupees } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, preview, product } from "@/lib/seo";
import FrameGallery from "@/components/frames/FrameGallery";

// cache: the page and its metadata share one database query
const getFrame = cache(async (slug) => {
  await connectDB();
  return FrameModel.findOne({ slug }).lean();
});

const describe = (frame, business) => {
  const price = frame.pricing?.discountPrice ?? frame.pricing?.currentPrice;
  // Led by the name, so frames that share a description still read differently
  return frame.description ? `${frame.name}: ${frame.description}` : [
    `${frame.name} photo frame from ${business.name}, ${business.town}.`,
    frame.sizes?.length && `Sizes: ${frame.sizes.join(", ")}.`,
    price != null && `${rupees(price)}.`,
  ].filter(Boolean).join(" ");
};

export async function generateMetadata({ params }) {
  const frame = await getFrame((await params).slug);
  if (!frame) return { title: "Frame not found" };
  const business = await getContent("business");
  return {
    title: `${frame.name} photo frame`,
    description: describe(frame, business),
    openGraph: preview(business, frame.images?.[0]),
  };
}

export default async function FramePage({ params }) {
  const frame = await getFrame((await params).slug);
  if (!frame) notFound();
  const studio = await getContent("business");
  const prices = await getContent("prices");
  const { sizesTitle, moreTitle } = await getContent("pages");

  const { currentPrice, discountPrice } = frame.pricing ?? {};
  const options = [
    ["Category", frame.category],
    ["Brand", frame.brand],
    ["Sizes", frame.sizes?.join(", ")],
    ["Display", frame.displayTypes?.join(", ")],
    ["Mat", frame.matTypes?.join(", ")],
    ...Object.entries(frame.specifications ?? {}).map(([key, value]) => [key, String(value)]),
  ].filter(([, value]) => value);

  // Same category first, then the newest others
  const others = JSON.parse(JSON.stringify(await FrameModel.find({ slug: { $ne: frame.slug } }).sort({ "metadata.createdAt": -1 }).limit(24).lean()));
  const related = [...others].sort((a, b) => (b.category === frame.category) - (a.category === frame.category)).slice(0, 3);

  return (
    <>
      <JsonLd data={product(studio, { name: frame.name, description: describe(frame, studio), path: `/frames/${frame.slug}`, images: [...(frame.images ?? [])], price: discountPrice ?? currentPrice, inStock: frame.availability?.inStock, sku: frame.fCode })} />
      <JsonLd data={breadcrumbs([["Store", "/store"], [frame.name, `/frames/${frame.slug}`]])} />
      <PageIntro
        title={frame.name}
        lead={`Code ${frame.fCode}`}
        back={
          <Link href="/store" className="link mb-3 inline-flex min-h-11 items-center text-sm">
            ← All frames
          </Link>
        }
      />
      <div className="container-page grid gap-10 section-compact md:grid-cols-2">
        <div>
          <FrameGallery key={frame.slug} images={[...(frame.images ?? [])]} name={frame.name} tryImage={frame.tryImage} />
        </div>

        <div>
          <p className="text-2xl font-bold">
            {rupees(discountPrice ?? currentPrice)}
            {discountPrice && (
              <span className="ml-3 text-base font-normal text-gray-400 line-through">
                {rupees(currentPrice)}
              </span>
            )}
          </p>
          <p className={`mt-2 text-sm font-medium ${frame.availability?.inStock ? "text-green-700" : "text-red-600"}`}>
            {frame.availability?.inStock ? "In stock" : "Out of stock"}
            {frame.availability?.customizable && " · Can be customised"}
          </p>

          {frame.description && <p className="mt-6 leading-relaxed text-gray-700">{frame.description}</p>}

          <dl className="mt-6 divide-y border-t">
            {options.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-3 text-sm">
                <dt className="capitalize text-gray-500">{label}</dt>
                <dd className="text-right text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>

          <a href={whatsappHref(`I would like to order ${frame.name} (code ${frame.fCode}).`, studio.whatsapp)} className="btn-primary mt-8 min-h-11 px-6">
            {studio.whatsapp ? "Order on WhatsApp" : "Contact us to order"}
          </a>

          <h2 className="title-card mt-10">{sizesTitle}</h2>
          <PriceTable rows={priceRows(prices.frames)} className="mt-3" />
          <p className="mt-4 text-sm text-gray-700">Ready in {prices.frameLeadTime}. {prices.frameDelivery}</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-page pb-16">
          <h2 className="title-section mb-8">{moreTitle}</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <FrameCard key={item._id} frame={item} />)}
          </div>
        </section>
      )}
    </>
  );
}
