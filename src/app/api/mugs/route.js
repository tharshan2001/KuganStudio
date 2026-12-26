import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import slugify from "slug";
import { verifyToken, isAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import MugModel from "@/lib/model/MugModel";
import { cleanMug } from "@/lib/mugs";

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
    console.error(`${req.method} /api/mugs error:`, err);
    return reply("The mug could not be saved", 500);
  }
};

async function freeSlug(name) {
  const base = slugify(name, { lower: true }) || "mug";
  let slug = base;
  for (let n = 1; await MugModel.exists({ slug }); n++) slug = `${base}-${n}`;
  return slug;
}

export const POST = admin(async (body) => {
  const { data, error } = cleanMug(body);
  if (error) return reply(error, 400);
  const mug = await MugModel.create({ ...data, slug: await freeSlug(data.name) });
  return NextResponse.json({ id: String(mug._id) }, { status: 201 });
});

// The address stays the same when an mug is renamed, so shared links keep working
export const PUT = admin(async (body) => {
  const { data, error } = cleanMug(body);
  if (error) return reply(error, 400);
  const mug = mongoose.isValidObjectId(body.id) && (await MugModel.findByIdAndUpdate(body.id, data));
  return mug ? NextResponse.json({ id: body.id }) : reply("Mug not found", 404);
});

export const DELETE = admin(async ({ id }) => {
  const mug = mongoose.isValidObjectId(id) && (await MugModel.findByIdAndDelete(id));
  return mug ? reply("Mug deleted", 200) : reply("Mug not found", 404);
});
