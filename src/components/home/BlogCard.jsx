"use client";

import Image from "next/image";

export default function BlogCard({ title, labels = [], images }) {
  return (
    <section className="container-page section">
      <div className="mb-10">
        <h2 className="title-section">{title}</h2>
        <p className="eyebrow mt-3">
          {labels.join(" · ")}
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2 md:gap-4">
        {images.map((img) => (
          <div key={img.src} className={`photo-zoom relative h-26 overflow-hidden rounded-lg sm:h-44 md:h-80 md:rounded-xl ${img.colSpan}`}>
            <Image src={img.src} alt={img.alt} fill sizes="75vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
