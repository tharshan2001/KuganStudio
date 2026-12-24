import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import Pagination from "@/components/ui/Pagination";
import { paginate } from "@/lib/paginate";
import FrameCard from "./FrameCard";
import FrameFilters from "./FrameFilters";

const PAGE_SIZE = 12;
const PRICES = [500, 1000, 2500, 5000];
const options = (values) => values.filter(Boolean).sort().map((value) => [value, value]);
// What the customer pays: the sale price when there is one
const price = { $ifNull: ["$pricing.discountPrice", { $ifNull: ["$pricing.currentPrice", 0] }] };

export default async function FrameGrid({ searchParams = {} }) {
  const query = {
    category: String(searchParams.category ?? ""),
    size: String(searchParams.size ?? ""),
    max: PRICES.includes(Number(searchParams.max)) ? String(searchParams.max) : "",
  };
  const where = {
    ...(query.category && { category: query.category }),
    ...(query.size && { sizes: query.size }),
    ...(query.max && { $expr: { $lte: [price, Number(query.max)] } }),
  };

  await connectDB();
  const [total, categories, sizes, any] = await Promise.all([
    FrameModel.countDocuments(where),
    FrameModel.distinct("category"),
    FrameModel.distinct("sizes"),
    FrameModel.exists({}),
  ]);

  if (!any) {
    return (
      <div className="flex justify-center py-20">
        <p className="text-gray-500">No frames found</p>
      </div>
    );
  }

  const paging = paginate(searchParams.page, total, PAGE_SIZE);
  // _id keeps the order steady when two frames share a time
  const found = await FrameModel.find(where).sort({ "metadata.createdAt": -1, _id: -1 }).skip(paging.skip).limit(PAGE_SIZE).lean();
  // Client components only accept plain values
  const frames = JSON.parse(JSON.stringify(found));
  const filters = [
    ["category", "Category", options(categories)],
    ["size", "Size", options(sizes)],
    ["max", "Price up to", PRICES.map((n) => [n, `Rs. ${n}`])],
  ].filter(([, , choices]) => choices.length);

  return (
    <section id="frames" className="container-page section-compact scroll-mt-24" aria-label="Frames">
      <FrameFilters query={query} filters={filters} total={total} />
      {frames.length ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {frames.map((frame) => <FrameCard key={frame._id} frame={frame} />)}
        </div>
      ) : (
        <p className="py-10 text-center text-gray-500">No frames match. Try a wider choice.</p>
      )}
      <Pagination {...paging} path="/store" query={query} hash="#frames" />
    </section>
  );
}
