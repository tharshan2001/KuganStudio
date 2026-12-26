import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import BookingBand from "@/components/site/BookingBand";
import AlbumCards from "@/components/site/AlbumCards";
import Pagination from "@/components/ui/Pagination";
import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";
import { listUrl, paginate } from "@/lib/paginate";

export const generateMetadata = () => pageMetadata("albums");

const PAGE_SIZE = 12;

export default async function AlbumsPage({ searchParams }) {
  const params = await searchParams;
  const { albumsTitle, albumsLead } = await getContent("pages");
  await connectDB();
  const occasions = (await AlbumModel.distinct("occasion", { published: true })).filter(Boolean).sort();
  const occasion = occasions.includes(params.occasion) ? params.occasion : "";
  const where = { published: true, ...(occasion && { occasion }) };
  const paging = paginate(params.page, await AlbumModel.countDocuments(where), PAGE_SIZE);
  const albums = await AlbumModel.find(where).sort({ createdAt: -1, _id: -1 }).skip(paging.skip).limit(PAGE_SIZE).lean();

  return (
    <>
      <PageIntro title={albumsTitle} lead={albumsLead} />
      <section id="albums" className="container-page section-compact scroll-mt-24">
        <h2 className="sr-only">Albums</h2>
        {occasions.length > 1 && (
          <nav className="mb-8 flex flex-wrap gap-2" aria-label="Show albums of">
            {["", ...occasions].map((name) => (
              <Link key={name} href={listUrl("/albums", { occasion: name })} scroll={false} aria-current={name === occasion ? "true" : undefined}
                className={`inline-flex min-h-11 items-center ${name === occasion ? "btn-primary" : "btn-secondary"}`}>
                {name || "All"}
              </Link>
            ))}
          </nav>
        )}
        {!albums.length && <p className="text-lead">Albums will be shown here soon. Ask at the studio to see one.</p>}
        <AlbumCards albums={albums} />
        <Pagination {...paging} path="/albums" query={{ occasion }} hash="#albums" />
      </section>
      <BookingBand />
    </>
  );
}
