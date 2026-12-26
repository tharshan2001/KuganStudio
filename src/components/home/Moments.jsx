import Link from "next/link";
import GalleryMasonry from "@/components/gallery/GalleryMasonry";
import { galleryTiles } from "@/lib/gallery/tiles";
import { getContent } from "@/lib/content/store";

const COUNT = 9;

// One photo from each category in turn, so the home page shows a mix
function mixed(items) {
  const groups = Object.values(Object.groupBy(items, (photo) => photo.category));
  return Array.from({ length: items.length }, (_, round) => groups.flatMap((group) => group.slice(round, round + 1))).flat();
}

// A first look at the gallery, under the home page's own heading
export default async function Moments({ title, labels }) {
  const { items } = await getContent("gallery");
  if (!items.length) return null;

  return (
    <section className="container-page section">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-4">
        <div>
          <h2 className="title-section">{title}</h2>
          {labels && <p className="eyebrow mt-3">{labels}</p>}
        </div>
        <Link href="/gallery" className="link inline-flex min-h-11 items-center">View gallery →</Link>
      </div>
      <GalleryMasonry items={galleryTiles(mixed(items).slice(0, COUNT))} batch={COUNT} />
    </section>
  );
}
