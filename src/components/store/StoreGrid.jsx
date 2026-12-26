import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import MugModel from "@/lib/model/MugModel";
import FrameCard from "@/components/frames/FrameCard";
import MugCard from "@/components/mugs/MugCard";
import Pagination from "@/components/ui/Pagination";
import { paginate } from "@/lib/paginate";
import StoreFilters from "./StoreFilters";
import Link from "next/link";
import { rupees } from "@/lib/content/format";
import { getContent } from "@/lib/content/store";

const PAGE_SIZE = 12;
const PRICES = [500, 1000, 2500, 5000];
// Newest first unless a price order is chosen. _id keeps the order steady on a tie.
const SORTS = { low: { price: 1, _id: -1 }, high: { price: -1, _id: -1 } };
const options = (values) => values.filter(Boolean).sort().map((value) => [value, value]);
// What the customer pays for a frame: the sale price when there is one
const framePrice = { $ifNull: ["$pricing.discountPrice", { $ifNull: ["$pricing.currentPrice", 0] }] };

// Frames and mugs in one list, newest first
export default async function StoreGrid({ searchParams = {} }) {
  const query = {
    type: ["frame", "mug"].includes(searchParams.type) ? searchParams.type : "",
    category: String(searchParams.category ?? ""),
    size: String(searchParams.size ?? ""),
    max: PRICES.includes(Number(searchParams.max)) ? String(searchParams.max) : "",
    sort: Object.hasOwn(SORTS, searchParams.sort) ? searchParams.sort : "",
  };
  // Mugs have no category or size, so choosing either means frames
  if (query.category || query.size) query.type = "frame";
  const frameWhere = {
    ...(query.category && { category: query.category }),
    ...(query.size && { sizes: query.size }),
    ...(query.max && { $expr: { $lte: [framePrice, Number(query.max)] } }),
  };
  const mugWhere = query.max ? { price: { $lte: Number(query.max) } } : {};
  const withFrames = query.type !== "mug";
  const withMugs = query.type !== "frame";

  await connectDB();
  const [frameCount, mugCount, categories, sizes, cheapestFrame, cheapestMug, prices] = await Promise.all([
    withFrames ? FrameModel.countDocuments(frameWhere) : 0,
    withMugs ? MugModel.countDocuments(mugWhere) : 0,
    FrameModel.distinct("category"),
    FrameModel.distinct("sizes"),
    // The cheapest of each kind, ignoring the price filter, to leave out empty price steps
    withFrames
      ? FrameModel.aggregate([
          { $match: { ...(query.category && { category: query.category }), ...(query.size && { sizes: query.size }) } },
          { $group: { _id: null, price: { $min: framePrice } } },
        ])
      : [],
    withMugs ? MugModel.aggregate([{ $group: { _id: null, price: { $min: "$price" } } }]) : [],
    getContent("prices"),
  ]);
  const cheapest = Math.min(...[...cheapestFrame, ...cheapestMug].map((row) => row.price));
  const steps = PRICES.filter((step) => step >= cheapest || String(step) === query.max);

  const total = frameCount + mugCount;
  const paging = paginate(searchParams.page, total, PAGE_SIZE);
  const frames = [{ $match: withFrames ? frameWhere : { _id: null } }, { $addFields: { kind: "frame", added: "$metadata.createdAt", price: framePrice } }];
  const mugs = [{ $match: withMugs ? mugWhere : { _id: null } }, { $addFields: { kind: "mug", added: "$createdAt" } }];
  const found = await FrameModel.aggregate([
    ...frames,
    { $unionWith: { coll: MugModel.collection.name, pipeline: mugs } },
    { $sort: SORTS[query.sort] ?? { added: -1, _id: -1 } },
    { $skip: paging.skip },
    { $limit: PAGE_SIZE },
  ]);
  // Client components only accept plain values
  const items = JSON.parse(JSON.stringify(found));
  const filters = [
    ...(query.type === "mug" ? [] : [["category", "Category", options(categories)], ["size", "Size", options(sizes)]]),
    ["max", "Price up to", steps.map((n) => [n, rupees(n)])],
  ].filter(([, , choices]) => choices.length);

  return (
    <section id="products" className="container-page scroll-mt-24 py-6 md:py-8" aria-label="Products">
      <StoreFilters query={query} filters={filters} total={total} />
      <p className="mb-6 text-sm text-gray-600">
        Order on WhatsApp. Frames are ready in {prices.frameLeadTime}. {prices.frameDelivery}
      </p>
      {items.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-8 md:gap-y-12 lg:grid-cols-3">
          {items.map((item) => (item.kind === "mug" ? <MugCard key={item._id} mug={item} /> : <FrameCard key={item._id} frame={item} />))}
        </div>
      ) : (
        <div className="py-10 text-center">
          <p className="text-gray-600">Nothing matches. Try a wider choice.</p>
          <Link href="/store#products" className="btn-secondary mt-4 min-h-11 px-6">Clear filters</Link>
        </div>
      )}
      <Pagination {...paging} path="/store" query={query} hash="#products" />
    </section>
  );
}
