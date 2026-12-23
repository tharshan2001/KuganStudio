import { getContent } from "./store";

// A page's title and description, as set in Admin > Search and sharing
export async function pageMetadata(page) {
  const search = await getContent("search");
  const description = search[`${page}Description`];
  return { title: search[`${page}Title`], ...(description && { description }) };
}
