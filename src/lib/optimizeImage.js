import { getCloudflareContext } from "@opennextjs/cloudflare";

const MAX_SIDE = 2400;

const streamOf = (bytes) => new Blob([bytes]).stream();

// Every uploaded photo is saved at most 2400px, as WebP, using Cloudflare Images.
// PNGs (logos, frame cut-outs) stay lossless so edges stay sharp.
export async function optimizeImage(bytes, format) {
  const { env } = await getCloudflareContext({ async: true });
  const { format: source, width, height } = await env.IMAGES.info(streamOf(bytes));

  // Already in the wanted shape: compressing again would only lose detail
  if (format !== "jpeg" && source === "image/webp" && Math.max(width, height) <= MAX_SIDE)
    return { bytes, type: "image/webp", extension: ".webp" };

  const output =
    format === "jpeg" ? { format: "image/jpeg", quality: 90 }
    : source === "image/png" ? { format: "image/png" }
    : { format: "image/webp", quality: 90 };

  const result = await env.IMAGES.input(streamOf(bytes))
    .transform({
      width: MAX_SIDE,
      height: MAX_SIDE,
      fit: "scale-down",
      ...(format === "jpeg" && { background: "#fff" }),
    })
    .output(output);

  return {
    bytes: Buffer.from(await result.response().arrayBuffer()),
    type: output.format,
    extension: { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" }[output.format],
  };
}
