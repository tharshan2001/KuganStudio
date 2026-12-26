import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import MugModel from "@/lib/model/MugModel";
import Photo from "@/components/Photo";
import PageHeader from "@/components/admin/PageHeader";
import DeleteFrameButton from "@/components/admin/DeleteFrameButton";
import Pagination from "@/components/ui/Pagination";
import { paginate } from "@/lib/paginate";
import { rupees } from "@/lib/content/format";

const PAGE_SIZE = 10;

export default async function AdminMugsPage({ searchParams }) {
  await requireAdminPage();
  const params = await searchParams;
  await connectDB();
  const total = await MugModel.countDocuments();
  const paging = paginate(params.page, total, PAGE_SIZE);
  const mugs = await MugModel.find().sort({ createdAt: -1, _id: -1 }).skip(paging.skip).limit(PAGE_SIZE).lean();

  return (
    <>
      <PageHeader title="Mugs" description={`${total} in total`}>
        <Link href="/admin/mugs/new" className="btn-primary">Add mug</Link>
      </PageHeader>

      <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
        {mugs.map((mug) => (
          <li key={String(mug._id)} className="flex flex-wrap items-center gap-4 p-4">
            <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded border bg-gray-100">
              <Photo src={mug.image} alt="" sizes="80px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{mug.name}</p>
              <p className="text-sm text-gray-500">{rupees(mug.price)} · {mug.inStock ? "In stock" : "Out of stock"}</p>
            </div>
            <div className="flex gap-4 text-sm">
              <a href={`/mugs/${mug.slug}`} target="_blank" rel="noreferrer" className="link">View</a>
              <Link href={`/admin/mugs/${mug._id}`} className="font-medium text-brand">Edit</Link>
              <DeleteFrameButton id={String(mug._id)} name={mug.name} url="/api/mugs" />
            </div>
          </li>
        ))}
        {!mugs.length && <li className="p-8 text-center text-sm text-gray-500">No mugs yet. Add one with a photo of the blank mug.</li>}
      </ul>
      <Pagination {...paging} sticky path="/admin/mugs" />
    </>
  );
}
