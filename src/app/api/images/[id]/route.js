import { Readable } from "node:stream";
import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { imageBucket } from "@/lib/images";

const notFound = () =>
  NextResponse.json({ message: "Image not found" }, { status: 404 });

// GET /api/images/:id (public)
export async function GET(_req, { params }) {
  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return notFound();

    const bucket = await imageBucket();
    const _id = new mongoose.mongo.ObjectId(id);
    const [file] = await bucket.find({ _id }).toArray();
    if (!file) return notFound();

    return new Response(Readable.toWeb(bucket.openDownloadStream(_id)), {
      headers: {
        "Content-Type": file.metadata.contentType,
        "Content-Length": String(file.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("GET /api/images/:id error:", err);
    return NextResponse.json({ message: "Failed to load image" }, { status: 500 });
  }
}
