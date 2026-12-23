"use client";

import { useState } from "react";
import Image from "next/image";

export default function GalleryGrid({ items }) {
  const categories = ["All", ...new Set(items.map((photo) => photo.category))];
  const [category, setCategory] = useState("All");
  const photos = items.filter((photo) => category === "All" || photo.category === category);

  return (
    <section className="container-page section-compact">
      <h2 className="sr-only">Photos</h2>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Show photos of">
        {categories.map((name) => (
          <button key={name} type="button" onClick={() => setCategory(name)} aria-pressed={name === category}
            className={`min-h-11 ${name === category ? "btn-primary" : "btn-secondary"}`}>
            {name}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, i) => (
          <div key={`${category}-${i}`} className="photo-zoom relative aspect-[3/2] overflow-hidden rounded-xl">
            <Image src={photo.image.src} alt={photo.image.alt} fill style={{ objectPosition: `${photo.image.x}% ${photo.image.y}%` }} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
