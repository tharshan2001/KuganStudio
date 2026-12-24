import { NextResponse } from "next/server";
import { verifyToken, isAdmin } from "@/lib/auth";
import { imageBucket } from "@/lib/images";
import { optimizeImage } from "@/lib/optimizeImage";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "video/mp4"];
const MAX_BYTES = 4 * 1024 * 1024;

// POST /api/images: upload one photo or MP4 video (admin only)
export async function POST(req) {
  try {
    const user = await verifyToken();
    if (!user)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (!isAdmin(user))
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });

    const form = await req.formData();
    const file = form.get("file");
    if (!file || typeof file === "string")
      return NextResponse.json({ message: "File is required" }, { status: 400 });
    if (!ALLOWED_TYPES.includes(file.type))
      return NextResponse.json(
        { message: "Use a JPG, PNG or WebP image, or an MP4 video" },
        { status: 400 }
      );
    if (file.size > MAX_BYTES)
      return NextResponse.json(
        { message: "The file must be under 4 MB" },
        { status: 400 }
      );

    let bytes = Buffer.from(await file.arrayBuffer());
    let type = file.type;
    let name = file.name;
    if (type !== "video/mp4") {
      try {
        const image = await optimizeImage(bytes, form.get("format"));
        ({ bytes, type } = image);
        name = name.replace(/\.\w+$/, "") + image.extension;
      } catch {
        return NextResponse.json({ message: "That image could not be read" }, { status: 400 });
      }
    }

    const bucket = await imageBucket();
    const upload = bucket.openUploadStream(name, {
      metadata: { contentType: type },
    });
    await new Promise((resolve, reject) => {
      upload.once("finish", resolve).once("error", reject);
      upload.end(bytes);
    });

    return NextResponse.json({ url: `/api/images/${upload.id}` }, { status: 201 });
  } catch (err) {
    console.error("POST /api/images error:", err);
    return NextResponse.json({ message: "Upload failed" }, { status: 500 });
  }
}
