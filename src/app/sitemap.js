import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";
import FrameModel from "@/lib/model/FrameModel";

export const revalidate = 300;

const PAGES = ["/", "/shoots", "/services", "/gallery", "/packages", "/store", "/printing", "/passport-photos", "/about", "/contact", "/book", "/faq", "/privacy", "/terms"];

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  let paths = PAGES;
  try {
    await connectDB();
    const [frames, albums] = await Promise.all([
      FrameModel.find({}, "slug").lean(),
      AlbumModel.find({ published: true }, "slug").lean(),
    ]);
    paths = [
      ...PAGES,
      ...frames.map(({ slug }) => `/frames/${slug}`),
      ...(albums.length ? ["/albums", ...albums.map(({ slug }) => `/albums/${slug}`)] : []),
    ];
  } catch {
    // Without the database, list the fixed pages only
  }
  return paths.map((path) => ({ url: new URL(path, base).href }));
}
