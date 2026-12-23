import Link from "next/link";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import Photo from "@/components/Photo";
import PageHeader from "@/components/admin/PageHeader";
import DeleteFrameButton from "@/components/admin/DeleteFrameButton";

export default async function AdminFramesPage({ searchParams }) {
  await requireAdminPage();
  const params = await searchParams;
  const query = String(params.q ?? "").trim();
  const stock = params.stock === "in" || params.stock === "out" ? params.stock : "";

  await connectDB();
  const all = await FrameModel.find().sort({ "metadata.createdAt": -1 }).lean();
  const needle = query.toLowerCase();
  const frames = all.filter(
    (frame) =>
      (!needle ||
        [frame.name, frame.fCode, frame.category, frame.brand].some((value) =>
          value?.toLowerCase().includes(needle)
        )) &&
      (!stock || Boolean(frame.availability?.inStock) === (stock === "in"))
  );

  const input = "field w-auto";

  return (
    <>
      <PageHeader title="Frames" description={`Showing ${frames.length} of ${all.length}`}>
        <Link href="/admin/frames/new" className="btn-primary">
          Add frame
        </Link>
      </PageHeader>

      {/* key resets the fields when the filters are cleared */}
      <form key={`${query}|${stock}`} className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={query} placeholder="Search name, code, category" aria-label="Search frames" className={`${input} min-w-0 flex-1 sm:max-w-xs`} />
        <select name="stock" defaultValue={stock} aria-label="Stock status" className={input}>
          <option value="">All stock</option>
          <option value="in">In stock</option>
          <option value="out">Out of stock</option>
        </select>
        <button type="submit" className="btn-secondary">Filter</button>
        {(query || stock) && (
          <Link href="/admin/frames" className="self-center text-sm text-brand font-medium">Clear</Link>
        )}
      </form>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-gray-200 text-gray-500">
            <tr>
              {["Frame", "Code", "Category", "Price (Rs.)", "Stock", "Actions"].map((heading) => (
                <th key={heading} className="px-4 py-3 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {frames.map((frame) => (
              <tr key={String(frame._id)}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {frame.images?.[0] ? (
                      <div className="relative h-11 w-11 shrink-0">
                        <Photo src={frame.images[0]} alt="" sizes="44px" className="rounded border object-cover" />
                      </div>
                    ) : (
                      <div className="h-11 w-11 shrink-0 rounded border bg-gray-100" />
                    )}
                    <span className="font-medium">{frame.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500">{frame.fCode}</td>
                <td className="px-4 py-3">{frame.category || "—"}</td>
                <td className="px-4 py-3 tabular-nums">{frame.pricing?.discountPrice ?? frame.pricing?.currentPrice ?? "—"}</td>
                <td className="whitespace-nowrap px-4 py-3">
                  {frame.availability?.inStock ? "✓ In stock" : "✕ Out of stock"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-4">
                    <Link href={`/admin/frames/${frame.slug}`} className="text-brand font-medium">Edit</Link>
                    <DeleteFrameButton id={String(frame._id)} name={frame.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {frames.length === 0 && (
          <p className="p-8 text-center text-sm text-gray-500">
            {all.length ? "No frames match these filters." : "No frames yet."}
          </p>
        )}
      </div>
    </>
  );
}
