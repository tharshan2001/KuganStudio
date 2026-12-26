import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import AlbumViewer from "@/components/site/AlbumViewer";
import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";
import { listUrl } from "@/lib/paginate";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbs, preview } from "@/lib/seo";
import { getContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

// cache: the page and its metadata share one database query
const getAlbum = cache(async (slug) => {
  await connectDB();
  return AlbumModel.findOne({ slug, published: true }).lean();
});

export async function generateMetadata({ params }) {
  const album = await getAlbum((await params).slug);
  if (!album) return { title: "Album not found" };
  const business = await getContent("business");
  return {
    title: /album/i.test(album.title) ? album.title : `${album.title} album`,
    description: `${album.title}: ${(album.occasion || "photo").toLowerCase()} album designed at ${business.name}, ${business.town}.`,
    openGraph: preview(business, album.cover),
  };
}

export default async function AlbumPage({ params }) {
  const album = await getAlbum((await params).slug);
  if (!album) notFound();

  return (
    <>
      <JsonLd data={breadcrumbs([["Album design", "/albums"], [album.title, `/albums/${album.slug}`]])} />
      <PageIntro title={album.title} lead={album.occasion} back={<Link href="/albums" className="link mb-3 inline-flex min-h-11 items-center text-sm">← All albums</Link>} />
      <div className="container-page section-compact">
        <AlbumViewer spreads={album.spreads} title={album.title} />
        <p className="mt-8 text-center">
          <Link href={listUrl("/book", { service: album.occasion, album: "yes" })} className="btn-primary min-h-11 px-6">Ask about an album</Link>
        </p>
      </div>
    </>
  );
}
