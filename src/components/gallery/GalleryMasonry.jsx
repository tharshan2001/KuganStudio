'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Masonry from "./Masonry";

const WIDE = "(min-width: 768px)";
const watch = (changed) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

// A photo's size, read before it joins the grid so nothing jumps once it is there
const sized = (item) =>
  new Promise((resolve) => {
    const image = new window.Image();
    image.onload = () => resolve({ ...item, width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => resolve(item);
    image.src = item.img;
  });

// Two columns on phones, three from tablets up. A click opens the photo large.
// More photos are added as the visitor scrolls towards the end.
export default function GalleryMasonry({ items, batch }) {
  const wide = useSyncExternalStore(watch, () => window.matchMedia(WIDE).matches, () => true);
  const [shown, setShown] = useState(() => items.slice(0, batch));
  const grid = useRef(null);
  const more = shown.length < items.length;

  useEffect(() => {
    if (!more) return undefined;
    let busy = false;
    let gone = false;
    const check = async () => {
      const box = grid.current.getBoundingClientRect();
      // No height yet means the first photos are still being laid out
      if (busy || !box.height || box.bottom > window.innerHeight + 600) return;
      busy = true;
      const next = await Promise.all(items.slice(shown.length, shown.length + batch).map(sized));
      if (!gone) setShown([...shown, ...next]);
    };
    // Fires when the grid takes its height, so a tall screen fills up without a scroll
    const resized = new ResizeObserver(check);
    resized.observe(grid.current);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      gone = true;
      resized.disconnect();
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [items, batch, shown, more]);

  // No captions, and no dragging: visitors look at the photos, they don't arrange them
  return (
    <>
      <div ref={grid}>
        <Masonry items={shown} columns={wide ? 3 : 2} gap={wide ? 16 : 8} captions="none" draggable={false} />
      </div>
      {more && <p className="mt-8 text-center text-sm text-gray-500">Loading more photos…</p>}
    </>
  );
}
