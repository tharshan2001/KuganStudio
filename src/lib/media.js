import { connectDB } from "@/lib/mongodb";
import ContentModel from "@/lib/model/ContentModel";
import FrameModel from "@/lib/model/FrameModel";
import { sections } from "@/lib/content/schema";

// The uploaded files mentioned anywhere inside a value
export const uploadIds = (value) => [...JSON.stringify(value ?? null).matchAll(/\/api\/images\/([a-f0-9]{24})/g)].map((match) => match[1]);

// Where each uploaded file is used: on the site now, or only in an earlier version
export async function mediaUse() {
  await connectDB();
  const [contents, frames] = await Promise.all([ContentModel.find().lean(), FrameModel.find().lean()]);
  const now = new Map();
  const earlier = new Set();
  const add = (id, place) => now.set(id, (now.get(id) ?? new Set()).add(place));

  for (const doc of contents) {
    uploadIds(doc.data).forEach((id) => add(id, sections[doc.key]?.title ?? doc.key));
    uploadIds(doc.history).forEach((id) => earlier.add(id));
  }
  for (const frame of frames) uploadIds(frame).forEach((id) => add(id, `Frame: ${frame.name}`));

  return { now, earlier };
}
