import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";
import Photo from "@/components/Photo";
import PageHeader from "@/components/admin/PageHeader";
import DeleteFrameButton from "@/components/admin/DeleteFrameButton";
import Pagination from "@/components/ui/Pagination";
import { paginate } from "@/lib/paginate";

const PAGE_SIZE = 10;

export default async function AdminAlbumsPage({ searchParams }) {
  await requireAdminPage();
  const params = await searchParams;
  await connectDB();
  const total = await AlbumModel.countDocuments();
  const paging = paginate(params.page, total, PAGE_SIZE);
  const albums = await AlbumModel.find().sort({ createdAt: -1, _id: -1 }).skip(paging.skip).limit(PAGE_SIZE).lean();

  return (
    <>
      <PageHeader title="Albums" description={`${total} in total`}>
        <Link href="/admin/albums/new" className="btn-primary">Add album</Link>
      </PageHeader>

      <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
        {albums.map((album) => (
          <li key={String(album._id)} className="flex flex-wrap items-center gap-4 p-4">
            <div className="relative h-12 w-28 shrink-0 overflow-hidden rounded border bg-gray-100">
              {album.cover && <Photo src={album.cover} alt="" sizes="112px" className="object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{album.title}</p>
              <p className="text-sm text-gray-500">
                {[album.occasion, `${album.spreads.length} spreads`, album.published ? "✓ Published" : "Draft"].filter(Boolean).join(" · ")}
              </p>
            </div>
            <div className="flex gap-4 text-sm">
              {album.published && <a href={`/albums/${album.slug}`} target="_blank" rel="noreferrer" className="link">View</a>}
              <Link href={`/admin/albums/${album._id}`} className="font-medium text-brand">Edit</Link>
              <DeleteFrameButton id={String(album._id)} name={album.title} url="/api/albums" />
            </div>
          </li>
        ))}
        {!albums.length && <li className="p-8 text-center text-sm text-gray-500">No albums yet. Add one with the exported spreads from Photoshop.</li>}
      </ul>
      <Pagination {...paging} sticky path="/admin/albums" />
    </>
  );
}
