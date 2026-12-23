"use client";

import { useState } from "react";
import Image from "next/image";
import { gallery } from "@/lib/studio";

const categories = ["All", ...new Set(gallery.map((photo) => photo.category))];

export default function GalleryGrid() {
  const [category, setCategory] = useState("All");
  const photos = gallery.filter((photo) => category === "All" || photo.category === category);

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
        {photos.map((photo) => (
          <div key={photo.alt} className="photo-zoom relative aspect-[3/2] overflow-hidden rounded-xl">
            <Image src={photo.image} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
