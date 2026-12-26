import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { verifyToken, isAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import ContentModel from "@/lib/model/ContentModel";
import { sections } from "@/lib/content/schema";
import { defaults } from "@/lib/content/defaults";
import { imageBucket } from "@/lib/images";
import { uploadIds } from "@/lib/media";
import { cleanFields } from "@/lib/content/validate";
import { mergePages, pagedFields } from "@/lib/content/pages";

// Changes whenever the content is saved or restored
const stamp = (doc) => doc?.updatedAt?.toISOString() ?? "";

// Keeps the last 10 versions, then puts the new one live
async function publish(key, data) {
  await connectDB();
  const doc = (await ContentModel.findOne({ key })) ?? new ContentModel({ key });
  if (doc.data) doc.history = [...doc.history, { data: doc.data, savedAt: doc.updatedAt }].slice(-10);
  doc.data = data;
  await doc.save();
  revalidatePath("/", "layout");
  return stamp(doc);
}

// The reply to send when the request is not from an admin or names no section
async function refuse(key) {
  const user = await verifyToken();
  if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  if (!isAdmin(user)) return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  if (!Object.hasOwn(sections, key)) return NextResponse.json({ message: "Unknown section" }, { status: 404 });
  return null;
}

// PUT /api/content/:section (admin only): save
export async function PUT(req, { params }) {
  try {
    const { section: key } = await params;
    const refused = await refuse(key);
    if (refused) return refused;

    let body = await req.json();
    if (pagedFields(key).length) {
      // Only some entries were sent, so they must still line up with what is stored
      await connectDB();
      const doc = await ContentModel.findOne({ key }).lean();
      body = body?.paging?.version === stamp(doc) && mergePages(key, { ...defaults[key], ...doc?.data }, body, body.paging.windows);
      if (!body) return NextResponse.json({ message: "This was changed somewhere else. Reload the page, then make your change again." }, { status: 409 });
    }

    let data;
    try {
      data = cleanFields(sections[key].fields, body);
    } catch (err) {
      return NextResponse.json({ message: err.message }, { status: 400 });
    }

    return NextResponse.json({ ok: true, version: await publish(key, data) });
  } catch (err) {
    console.error("PUT /api/content error:", err);
    return NextResponse.json({ message: "Could not save" }, { status: 500 });
  }
}

// POST /api/content/:section { version } (admin only): restore an earlier
// version by the time it was saved, or "original" for the site as delivered
export async function POST(req, { params }) {
  try {
    const { section: key } = await params;
    const refused = await refuse(key);
    if (refused) return refused;

    const { version } = await req.json();
    await connectDB();
    const data =
      version === "original"
        ? defaults[key]
        : (await ContentModel.findOne({ key }).lean())?.history.find((entry) => new Date(entry.savedAt).toISOString() === version)?.data;
    if (!data) return NextResponse.json({ message: "That version is no longer kept" }, { status: 404 });

    const ids = [...new Set(uploadIds(data))].map((id) => new mongoose.mongo.ObjectId(id));
    if (ids.length && (await (await imageBucket()).find({ _id: { $in: ids } }).toArray()).length < ids.length)
      return NextResponse.json({ message: "A file in that version has been deleted" }, { status: 409 });

    await publish(key, data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/content error:", err);
    return NextResponse.json({ message: "Could not restore" }, { status: 500 });
  }
}
