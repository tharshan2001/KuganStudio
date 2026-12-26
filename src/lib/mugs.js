import { DEFAULT_AREA } from "@/lib/mugDraw";

// Checks what the admin form sends. Returns { data } or { error }.
export function cleanMug(body) {
  const name = String(body?.name ?? "").trim().slice(0, 100);
  if (!name) return { error: "Give the mug a name" };
  const price = Number(body.price);
  if (!(price > 0)) return { error: "Enter the price in rupees" };
  const image = String(body.image ?? "");
  if (!/^\/api\/images\/[a-f0-9]{24}$/.test(image)) return { error: "Upload a photo of the mug" };
  const limit = (key, min, max) => {
    const value = Number(body.area?.[key]);
    return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : DEFAULT_AREA[key];
  };
  const area = { x: limit("x", 0, 95), y: limit("y", 0, 95), w: limit("w", 5, 100), h: limit("h", 5, 100), bend: limit("bend", 0, 10) };
  const description = String(body.description ?? "").trim().slice(0, 1000);
  return { data: { name, price: Math.round(price), image, area, description, inStock: body.inStock !== false } };
}
