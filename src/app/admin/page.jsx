import Link from "next/link";
import mongoose from "mongoose";
import {
  ArrowTopRightOnSquareIcon,
  BanknotesIcon,
  BookOpenIcon,
  CheckCircleIcon,
  FolderIcon,
  PhotoIcon,
  PlusCircleIcon,
  RectangleStackIcon,
  StarIcon,
} from "@heroicons/react/24/outline";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import ContentModel from "@/lib/model/ContentModel";
import AlbumModel from "@/lib/model/AlbumModel";
import PageHeader from "@/components/admin/PageHeader";
import { sections } from "@/lib/content/schema";
import { getStored } from "@/lib/content/store";

const tasks = [
  ["Change a price", "Prints, cups and frame sizes", "/admin/content/prices", BanknotesIcon],
  ["Add a frame", "Photo, name and price", "/admin/frames/new", PlusCircleIcon],
  ["Add gallery photos", "Show your latest work", "/admin/content/gallery", RectangleStackIcon],
  ["Add an album", "Show a finished design", "/admin/albums/new", BookOpenIcon],
  ["Add a review", "In the customer's own words", "/admin/content/reviews", StarIcon],
];

const OUT = { "availability.inStock": { $ne: true } };
const NO_PHOTO = { "images.0": { $exists: false } };
const NO_TEXT = { description: { $in: ["", null] } };
const WRONG = { $or: [OUT, NO_PHOTO, NO_TEXT] };
const SHOWN = 5;

const problems = (frame) =>
  [
    !frame.availability?.inStock && "Out of stock",
    !frame.images?.length && "No photo",
    !frame.description?.trim() && "No description",
  ].filter(Boolean);

const when = (date) => new Date(date).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Colombo" });

export default async function AdminDashboard() {
  await requireAdminPage();
  await connectDB();

  const [frameCount, outCount, wrongCount, wrong, newest, categories, contents, library, business, gallery, reviews, albumCount, publishedCount, newestAlbums] = await Promise.all([
    FrameModel.countDocuments(),
    FrameModel.countDocuments(OUT),
    FrameModel.countDocuments(WRONG),
    FrameModel.find(WRONG).sort({ "metadata.updatedAt": -1 }).limit(SHOWN).lean(),
    FrameModel.find().sort({ "metadata.updatedAt": -1 }).limit(SHOWN).select("name slug metadata.updatedAt").lean(),
    FrameModel.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }, { $sort: { count: -1, _id: 1 } }]),
    ContentModel.find().select("key updatedAt").lean(),
    mongoose.connection.db.collection("images.files").aggregate([{ $group: { _id: null, count: { $sum: 1 }, bytes: { $sum: "$length" } } }]).toArray(),
    getStored("business"),
    getStored("gallery"),
    getStored("reviews"),
    AlbumModel.countDocuments(),
    AlbumModel.countDocuments({ published: true }),
    AlbumModel.find().sort({ updatedAt: -1 }).limit(SHOWN).select("title updatedAt").lean(),
  ]);

  const saved = new Set(contents.map((doc) => doc.key));
  const realReviews = reviews.items.filter((review) => review.genuine).length;

  // What a new site still needs before customers rely on it
  const steps = [
    ["Add your phone number", business.phone, "business"],
    ["Add your WhatsApp number", business.whatsapp, "business"],
    ["Check your address and opening hours", saved.has("business"), "business"],
    ["Check your prices", saved.has("prices"), "prices"],
    ["Add a real customer review", realReviews > 0, "reviews"],
  ];
  const done = steps.filter(([, ok]) => ok).length;

  const stats = [
    ["Frames", frameCount, outCount ? `${outCount} out of stock` : "All in stock", "/admin/frames", PhotoIcon],
    ["Albums", albumCount, `${publishedCount} published`, "/admin/albums", BookOpenIcon],
    ["Gallery photos", gallery.items.length, "On the Gallery page", "/admin/content/gallery", RectangleStackIcon],
    ["Reviews", realReviews, realReviews ? "Agreed by customers" : "None yet", "/admin/content/reviews", StarIcon],
    ["Uploaded files", library[0]?.count ?? 0, `${((library[0]?.bytes ?? 0) / 1048576).toFixed(1)} MB used`, "/admin/media", FolderIcon],
  ];

  const recent = [
    ...contents.filter((doc) => Object.hasOwn(sections, doc.key)).map((doc) => [sections[doc.key].title, `/admin/content/${doc.key}`, doc.updatedAt]),
    ...newest.map((frame) => [`Frame: ${frame.name}`, `/admin/frames/${frame.slug}`, frame.metadata?.updatedAt]),
    ...newestAlbums.map((album) => [`Album: ${album.title}`, `/admin/albums/${album._id}`, album.updatedAt]),
  ]
    .filter(([, , date]) => date)
    .sort((a, b) => new Date(b[2]) - new Date(a[2]))
    .slice(0, SHOWN);

  // Five named categories at most, the rest together
  const named = categories.map(({ _id, count }) => [_id?.trim() || "Uncategorised", count]);
  const bars = named.length <= 6 ? named : [...named.slice(0, 5), ["Other", named.slice(5).reduce((sum, [, count]) => sum + count, 0)]];
  const largest = Math.max(1, ...bars.map(([, count]) => count));

  const empty = "mt-3 text-sm text-gray-500";

  return (
    <>
      <PageHeader title="Dashboard" description="What would you like to change today?">
        <a href="/" target="_blank" rel="noreferrer" className="btn-secondary gap-2">
          Open website <ArrowTopRightOnSquareIcon className="h-4 w-4" />
        </a>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {tasks.map(([title, text, href, Icon]) => (
          <Link key={href} href={href} className="card flex items-center gap-3 transition-colors hover:border-accent">
            <Icon className="h-7 w-7 shrink-0 text-accent" />
            <span>
              <span className="block font-semibold text-brand">{title}</span>
              <span className="block text-sm text-gray-500">{text}</span>
            </span>
          </Link>
        ))}
      </div>

      {done < steps.length && (
        <section className="card mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="title-card">Finish setting up</h2>
            <p className="text-sm text-gray-500">{done} of {steps.length} done</p>
          </div>
          <progress value={done} max={steps.length} aria-label="Setup progress" className="mt-3 block h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-brand [&::-webkit-progress-bar]:bg-gray-200 [&::-webkit-progress-value]:bg-brand" />
          <ul className="mt-2 divide-y divide-gray-100">
            {steps.map(([label, ok, section]) => (
              <li key={label} className="flex min-h-11 items-center justify-between gap-3 text-sm">
                <span className={`flex items-center gap-2 ${ok ? "text-gray-500" : "text-gray-900"}`}>
                  {ok ? <CheckCircleIcon className="h-5 w-5 text-green-700" /> : <span className="mx-0.5 h-4 w-4 rounded-full border border-gray-400" />}
                  {label}
                  {ok && <span className="sr-only">(done)</span>}
                </span>
                {!ok && <Link href={`/admin/content/${section}`} aria-label={label} className="link inline-flex min-h-11 items-center">Do it →</Link>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-5">
        {stats.map(([label, value, note, href, Icon]) => (
          <Link key={label} href={href} className="card transition-colors hover:border-brand">
            <span className="flex items-center justify-between gap-2 text-sm text-gray-500">
              {label} <Icon className="h-5 w-5 shrink-0" />
            </span>
            <span className="mt-2 block text-3xl font-semibold text-gray-900">{value}</span>
            <span className="mt-1 block text-sm text-gray-500">{note}</span>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <section className="card">
          <h2 className="title-card">Needs attention ({wrongCount})</h2>
          {!wrongCount && <p className={empty}>Nothing to fix.</p>}
          <ul className="mt-2 divide-y divide-gray-100">
            {wrong.map((frame) => (
              <li key={String(frame._id)} className="flex items-center justify-between gap-3 py-2 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{frame.name}</p>
                  <p className="text-gray-500">{problems(frame).join(" · ")}</p>
                </div>
                <Link href={`/admin/frames/${frame.slug}`} aria-label={`Fix ${frame.name}`} className="link inline-flex min-h-11 items-center">Fix</Link>
              </li>
            ))}
          </ul>
          {wrongCount > SHOWN && <Link href="/admin/frames" className="link text-sm">See all frames</Link>}
        </section>

        <section className="card">
          <h2 className="title-card">Recently changed</h2>
          {!recent.length && <p className={empty}>No changes yet.</p>}
          <ul className="mt-2 divide-y divide-gray-100">
            {recent.map(([title, href, date]) => (
              <li key={href}>
                <Link href={href} className="flex min-h-11 items-center justify-between gap-3 text-sm hover:text-brand">
                  <span className="min-w-0 truncate font-medium">{title}</span>
                  <span className="shrink-0 text-gray-500">{when(date)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="title-card">Frames by category</h2>
          {!bars.length && <p className={empty}>No frames yet.</p>}
          <ul className="mt-4 space-y-3">
            {bars.map(([name, count]) => (
              <li key={name} title={`${name}: ${count} frames`} className="flex items-center gap-3 text-sm">
                <span className="w-28 shrink-0 truncate text-gray-600">{name}</span>
                <span className="flex-1">
                  <span className="block h-3 rounded-r bg-brand" style={{ width: `${(count / largest) * 100}%` }} />
                </span>
                <span className="w-8 text-right tabular-nums">{count}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
