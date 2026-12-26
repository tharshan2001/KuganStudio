import Link from "next/link";
import GalleryMasonry from "@/components/gallery/GalleryMasonry";
import { galleryTiles } from "@/lib/gallery/tiles";
import { listUrl } from "@/lib/paginate";

// Photos shown at first, and added each time the visitor nears the end
const BATCH = 12;

export default function GalleryGrid({ items, searchParams = {} }) {
  const categories = [...new Set(items.map((photo) => photo.category))];
  const asked = String(searchParams.category ?? "");
  const category = categories.includes(asked) ? asked : "";
  const matching = items.filter((photo) => !category || photo.category === category);

  const tiles = galleryTiles(matching);

  return (
    <section id="photos" className="container-page section-compact scroll-mt-24">
      <h2 className="sr-only">Photos</h2>
      <nav className="mb-8 flex flex-wrap gap-2" aria-label="Show photos of">
        {["", ...categories].map((name) => (
          <Link key={name} href={listUrl("/gallery", { category: name })} scroll={false} aria-current={name === category ? "true" : undefined}
            className={`inline-flex min-h-11 items-center ${name === category ? "btn-primary" : "btn-secondary"}`}>
            {name || "All"}
          </Link>
        ))}
      </nav>
      {/* A new key per category, so each one starts again from the top */}
      <GalleryMasonry key={category} items={tiles} batch={BATCH} />
    </section>
  );
}
