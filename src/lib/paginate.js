// Which slice of a list a ?page= value asks for. Out-of-range pages are pulled back in.
export function paginate(requested, total, size) {
  const pages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(requested)) || 1));
  return { page, pages, size, total, skip: (page - 1) * size };
}

// A link to the same list with these query values; empty ones are left out
export function listUrl(path, query) {
  const search = new URLSearchParams(
    Object.entries(query).filter(([, value]) => value).map(([key, value]) => [key, String(value)])
  ).toString();
  return search ? `${path}?${search}` : path;
}
