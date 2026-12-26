import { paginate } from "@/lib/paginate";
import { sections } from "./schema";

// Lists with a pageSize are edited one page at a time
export const pagedFields = (section) => sections[section].fields.filter((field) => field.pageSize);

// The entries the address asks for, and where each slice sits in its whole list
export function pageContent(section, content, searchParams) {
  const values = { ...content };
  const windows = {};
  for (const { key, pageSize } of pagedFields(section)) {
    const list = content[key] ?? [];
    windows[key] = paginate(searchParams[key], list.length, pageSize);
    values[key] = list.slice(windows[key].skip, windows[key].skip + pageSize);
  }
  return { values, windows };
}

// Puts edited pages back into the stored lists, leaving every other entry alone.
// Each paged list must say which entries it replaces, or a page could overwrite the whole list.
export function mergePages(section, stored, body, windows) {
  const merged = { ...body };
  for (const { key } of pagedFields(section)) {
    const { skip, count } = windows?.[key] ?? {};
    const list = stored[key] ?? [];
    if (!Array.isArray(body[key]) || !Number.isInteger(skip) || !Number.isInteger(count) || skip < 0 || count < 0 || skip + count > list.length)
      return null;
    merged[key] = list.toSpliced(skip, count, ...body[key]);
  }
  return merged;
}
