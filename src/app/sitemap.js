import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";
import FrameModel from "@/lib/model/FrameModel";
import MugModel from "@/lib/model/MugModel";
import { getContent } from "@/lib/content/store";
import { absolute } from "@/lib/seo";
import { SERVICE_PAGES } from "@/lib/services";
import { slugify } from "@/lib/slug";

export const revalidate = 300;

const PAGES = ["/", "/shoots", "/services", "/gallery", "/packages", "/store", "/printing", "/passport-photos", "/about", "/contact", "/book", "/faq", "/privacy", "/terms"];

export default async function sitemap() {
  const [shoots, gallery] = await Promise.all([getContent("shoots"), getContent("gallery")]);
  // Listing a page's photos helps them into image search, including the ones drawn by script
  const entry = (path, images = []) => ({ url: absolute(path), ...(images.length && { images: images.filter(Boolean).map(absolute) }) });
  const entries = [
    ...PAGES.map((path) => entry(path, path === "/gallery" ? gallery.items.map(({ image }) => image.src) : [])),
    ...SERVICE_PAGES.map((id) => entry(`/services/${id}`)),
    ...shoots.items.map(({ name, image }) => entry(`/shoots/${slugify(name)}`, [image.src])),
  ];
  try {
    await connectDB();
    const [frames, mugs, albums] = await Promise.all([
      FrameModel.find({}, "slug images").lean(),
      MugModel.find({}, "slug image").lean(),
      AlbumModel.find({ published: true }, "slug cover").lean(),
    ]);
    entries.push(
      ...frames.map(({ slug, images }) => entry(`/frames/${slug}`, [...(images ?? [])])),
      ...mugs.map(({ slug, image }) => entry(`/mugs/${slug}`, [image])),
      ...(albums.length ? [entry("/albums"), ...albums.map(({ slug, cover }) => entry(`/albums/${slug}`, [cover]))] : []),
    );
  } catch {
    // Without the database, list the other pages only
  }
  return entries;
}
