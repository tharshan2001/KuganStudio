import sharp from "sharp";

const MAX_SIDE = 2400;

// Every uploaded photo is saved upright, at most 2400px, as WebP.
// PNGs (logos, frame cut-outs) stay lossless so edges stay sharp.
export async function optimizeImage(bytes, format) {
  const image = sharp(bytes);
  const { width, height, orientation = 1, format: source } = await image.metadata();

  // Already in the wanted shape: compressing again would only lose detail
  if (format !== "jpeg" && source === "webp" && orientation === 1 && Math.max(width, height) <= MAX_SIDE)
    return { bytes, type: "image/webp", extension: ".webp" };

  image.rotate().resize(MAX_SIDE, MAX_SIDE, { fit: "inside", withoutEnlargement: true });

  if (format === "jpeg")
    return { bytes: await image.flatten({ background: "#fff" }).jpeg({ quality: 90 }).toBuffer(), type: "image/jpeg", extension: ".jpg" };

  const options = source === "png" ? { lossless: true } : { quality: 90 };
  return { bytes: await image.webp(options).toBuffer(), type: "image/webp", extension: ".webp" };
}
