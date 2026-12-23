import { Readable } from "node:stream";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { verifyToken, isAdmin } from "@/lib/auth";
import { imageBucket } from "@/lib/images";
import { mediaUse } from "@/lib/media";

const notFound = () =>
  NextResponse.json({ message: "Image not found" }, { status: 404 });

// GET /api/images/:id (public). Serves byte ranges, which iPhones need to play video.
export async function GET(req, { params }) {
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    const bucket = await imageBucket();
    const _id = new mongoose.mongo.ObjectId(id);
    const [file] = await bucket.find({ _id }).toArray();
    if (!file) return notFound();

    const headers = {
      "Content-Type": file.metadata.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
    };

    // "bytes=0-99", "bytes=100-" or "bytes=-100"
    const range = req.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
    let start = 0;
    let end = file.length - 1;
    if (range && (range[1] || range[2])) {
      if (range[1]) {
        start = Number(range[1]);
        if (range[2]) end = Math.min(end, Number(range[2]));
      } else {
        start = Math.max(0, file.length - Number(range[2]));
      }
      if (start > end) {
        return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${file.length}` } });
      }
      headers["Content-Range"] = `bytes ${start}-${end}/${file.length}`;
    }

    headers["Content-Length"] = String(end - start + 1);
    // GridFS treats `end` as the first byte not wanted
    const stream = bucket.openDownloadStream(_id, { start, end: end + 1 });
    return new Response(Readable.toWeb(stream), { status: headers["Content-Range"] ? 206 : 200, headers });
  } catch (err) {
    console.error("GET /api/images/:id error:", err);
    return NextResponse.json({ message: "Failed to load image" }, { status: 500 });
  }
}

// DELETE /api/images/:id (admin only). Files the site is showing stay.
export async function DELETE(req, { params }) {
  try {
    const user = await verifyToken();
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (!isAdmin(user)) return NextResponse.json({ message: "Forbidden" }, { status: 403 });

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    const places = (await mediaUse()).now.get(id);
    if (places) return NextResponse.json({ message: `Still used in: ${[...places].join(", ")}` }, { status: 409 });

    const bucket = await imageBucket();
    const _id = new mongoose.mongo.ObjectId(id);
    if (!(await bucket.find({ _id }).hasNext())) return notFound();
    await bucket.delete(_id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/images/:id error:", err);
    return NextResponse.json({ message: "Could not delete" }, { status: 500 });
  }
}
