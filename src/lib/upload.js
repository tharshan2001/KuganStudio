// Browser helpers for admin photo uploads
const MAX_SIDE = 2400;

// Shrink a photo before upload, so uploads are quick on a phone connection.
// The server saves it as WebP; browsers that cannot write WebP send a JPEG.
export async function compress(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const encode = (type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

  let blob = await encode("image/webp", 0.9);
  if (blob.type !== "image/webp") {
    // JPEG has no transparency, so put white behind the photo
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    blob = await encode("image/jpeg", 0.92);
  }
  const extension = blob.type === "image/webp" ? ".webp" : ".jpg";
  return new File([blob], file.name.replace(/\.\w+$/, "") + extension, { type: blob.type });
}

// format "jpeg" is for pictures that other sites read, which may not take WebP
export async function upload(file, format) {
  const body = new FormData();
  body.append("file", file);
  if (format) body.append("format", format);
  const res = await fetch("/api/images", { method: "POST", body });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.url;
}
