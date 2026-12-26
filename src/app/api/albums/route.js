import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import slugify from "slug";
import { verifyToken, isAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import AlbumModel from "@/lib/model/AlbumModel";
import { cleanAlbum } from "@/lib/albums";

const reply = (message, status) => NextResponse.json({ message }, { status });

// Every handler here is for the admin only
const admin = (handler) => async (req) => {
  try {
    const user = await verifyToken();
    if (!user) return reply("Unauthorized", 401);
    if (!isAdmin(user)) return reply("Forbidden", 403);
    await connectDB();
    const response = await handler(await req.json());
    if (response.ok) revalidatePath("/", "layout");
    return response;
  } catch (err) {
    console.error(`${req.method} /api/albums error:`, err);
    return reply("The album could not be saved", 500);
  }
};

async function freeSlug(title) {
  const base = slugify(title, { lower: true }) || "album";
  let slug = base;
  for (let n = 1; await AlbumModel.exists({ slug }); n++) slug = `${base}-${n}`;
  return slug;
}

export const POST = admin(async (body) => {
  const { data, error } = cleanAlbum(body);
  if (error) return reply(error, 400);
  const album = await AlbumModel.create({ ...data, slug: await freeSlug(data.title) });
  return NextResponse.json({ id: String(album._id) }, { status: 201 });
});

// The address stays the same when an album is renamed, so shared links keep working
export const PUT = admin(async (body) => {
  const { data, error } = cleanAlbum(body);
  if (error) return reply(error, 400);
  const album = mongoose.isValidObjectId(body.id) && (await AlbumModel.findByIdAndUpdate(body.id, data));
  return album ? NextResponse.json({ id: body.id }) : reply("Album not found", 404);
});

export const DELETE = admin(async ({ id }) => {
  const album = mongoose.isValidObjectId(id) && (await AlbumModel.findByIdAndDelete(id));
  return album ? reply("Album deleted", 200) : reply("Album not found", 404);
});
