import { cache } from "react";
import { builtins } from "./builtins";
import { defaults } from "./defaults";

// Saved content over the built-in defaults, as admin edits it.
// A database problem shows the defaults.
export const getStored = cache(async (key) => {
  let saved;
  try {
    const { connectDB } = await import("@/lib/mongodb");
    const { default: ContentModel } = await import("@/lib/model/ContentModel");
    await connectDB();
    saved = (await ContentModel.findOne({ key }).lean())?.data;
  } catch (err) {
    console.error(`Content "${key}" not loaded:`, err.message);
  }
  return { ...defaults[key], ...saved };
});

// Swaps "builtin:name" for the photo's real address
function resolve(value) {
  if (typeof value === "string") return value.startsWith("builtin:") ? builtins[value.slice(8)] : value;
  if (Array.isArray(value)) return value.map(resolve);
  if (value?.constructor === Object) return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, resolve(item)]));
  return value;
}

// The same content, ready to show on the site
export const getContent = async (key) => resolve(await getStored(key));
