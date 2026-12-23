import Link from "next/link";
import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  PhotoIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/outline";
import { requireAdminPage } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import FrameModel from "@/lib/model/FrameModel";
import PageHeader from "@/components/admin/PageHeader";

const card = "card";

function byCategory(frames) {
  const counts = new Map();
  for (const frame of frames) {
    const name = frame.category?.trim() || "Uncategorised";
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const sorted = [...counts].sort((a, b) => b[1] - a[1]);
  if (sorted.length <= 6) return sorted;
  const rest = sorted.slice(5).reduce((sum, [, count]) => sum + count, 0);
  return [...sorted.slice(0, 5), ["Other", rest]];
}

function problems(frame) {
  return [
    !frame.availability?.inStock && "Out of stock",
    !frame.images?.length && "No photo",
    !frame.description?.trim() && "No description",
  ].filter(Boolean);
}

export default async function AdminDashboard() {
  await requireAdminPage();
  await connectDB();
  const frames = await FrameModel.find().sort({ "metadata.updatedAt": -1 }).lean();

  const inStock = frames.filter((f) => f.availability?.inStock).length;
  const stats = [
    { label: "Total frames", value: frames.length, icon: RectangleStackIcon },
    { label: "In stock", value: inStock, icon: CheckCircleIcon },
    { label: "Out of stock", value: frames.length - inStock, icon: ExclamationTriangleIcon },
    { label: "Without a photo", value: frames.filter((f) => !f.images?.length).length, icon: PhotoIcon },
  ];

  const categories = byCategory(frames);
  const largest = Math.max(1, ...categories.map(([, count]) => count));
  const attention = frames.filter((f) => problems(f).length);

  return (
    <>
      <PageHeader title="Dashboard" description="An overview of your frame catalogue.">
        <Link href="/admin/frames/new" className="btn-primary">
          Add frame
        </Link>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className={card}>
            <div className="flex items-center justify-between text-gray-500">
              <p className="text-sm">{label}</p>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-2 text-3xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className={card}>
          <h2 className="font-semibold">Frames by category</h2>
          {categories.length === 0 && <p className="mt-4 text-sm text-gray-500">No frames yet.</p>}
          <ul className="mt-4 space-y-3">
            {categories.map(([name, count]) => (
              <li key={name} title={`${name}: ${count} frames`} className="flex items-center gap-3 text-sm">
                <span className="w-32 shrink-0 truncate text-gray-600">{name}</span>
                <span className="flex-1">
                  <span
                    className="block h-3 rounded-r bg-brand"
                    style={{ width: `${(count / largest) * 100}%` }}
                  />
                </span>
                <span className="w-8 text-right tabular-nums">{count}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <h2 className="font-semibold">Needs attention ({attention.length})</h2>
          {attention.length === 0 && <p className="mt-4 text-sm text-gray-500">Nothing to fix.</p>}
          <ul className="mt-2 divide-y divide-gray-100">
            {attention.slice(0, 6).map((frame) => (
              <li key={String(frame._id)} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium">{frame.name}</p>
                  <p className="text-gray-500">{problems(frame).join(" · ")}</p>
                </div>
                <Link href={`/admin/frames/${frame.slug}`} className="text-brand font-medium">
                  Fix
                </Link>
              </li>
            ))}
          </ul>
          {attention.length > 6 && (
            <Link href="/admin/frames" className="text-sm text-brand font-medium">See all frames</Link>
          )}
        </section>
      </div>
    </>
  );
}
