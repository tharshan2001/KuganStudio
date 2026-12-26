import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";

export const MAX_SPREADS = 60;

// Checks what the admin form sends. Returns { data } or { error }.
export function cleanAlbum(body) {
  const title = String(body?.title ?? "").trim().slice(0, 100);
  if (!title) return { error: "Give the album a name" };
  const spreads = Array.isArray(body.spreads) ? body.spreads : [];
  if (spreads.length > MAX_SPREADS) return { error: `An album can hold ${MAX_SPREADS} spreads` };
  if (!spreads.every((url) => typeof url === "string" && /^\/api\/images\/[a-f0-9]{24}$/.test(url)))
    return { error: "Upload the spreads again" };
  const published = body.published === true;
  const consent = body.consent === true;
  if (published && !spreads.length) return { error: "Add at least one spread before publishing" };
  if (published && !consent) return { error: "Tick that the family agreed before publishing" };
  const cover = spreads.includes(body.cover) ? body.cover : (spreads[0] ?? "");
  return { data: { title, occasion: String(body.occasion ?? "").trim().slice(0, 100), spreads, cover, published, consent } };
}

// Whether visitors have any album to see. A database problem hides the links.
export async function hasAlbums() {
  try {
    await connectDB();
    return Boolean(await AlbumModel.exists({ published: true }));
  } catch {
    return false;
  }
}

// The newest published albums. None when the database is unreachable.
export async function latestAlbums(limit) {
  try {
    await connectDB();
    return await AlbumModel.find({ published: true }).sort({ createdAt: -1, _id: -1 }).limit(limit).lean();
  } catch {
    return [];
  }
}
