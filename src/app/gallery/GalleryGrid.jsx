import Image from "next/image";
import Link from "next/link";
import Pagination from "@/components/ui/Pagination";
import { listUrl, paginate } from "@/lib/paginate";

const PAGE_SIZE = 12;

// Only the photos for this page are sent to the browser
export default function GalleryGrid({ items, searchParams = {} }) {
  const categories = [...new Set(items.map((photo) => photo.category))];
  const asked = String(searchParams.category ?? "");
  const category = categories.includes(asked) ? asked : "";
  const matching = items.filter((photo) => !category || photo.category === category);
  const paging = paginate(searchParams.page, matching.length, PAGE_SIZE);
  const photos = matching.slice(paging.skip, paging.skip + PAGE_SIZE);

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
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, i) => (
          <div key={`${category}-${paging.page}-${i}`} className="photo-zoom relative aspect-[3/2] overflow-hidden rounded-xl">
            <Image src={photo.image.src} alt={photo.image.alt} fill style={{ objectPosition: `${photo.image.x}% ${photo.image.y}%` }} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
      <Pagination {...paging} path="/gallery" query={{ category }} hash="#photos" />
    </section>
  );
}
