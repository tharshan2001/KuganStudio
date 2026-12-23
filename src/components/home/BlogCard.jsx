"use client";

import Image from "next/image";

export default function BlogCard({ title, subTitle, images }) {
  return (
    <section className="container-page section">
      <div className="mb-10">
        <h2 className="title-section">{title}</h2>
        {subTitle && <p className="eyebrow mt-3">{subTitle}</p>}
      </div>

      <div className="grid grid-cols-4 gap-2 md:gap-4">
        {images.map((img, i) => (
          <div key={i} className={`photo-zoom relative h-26 overflow-hidden rounded-lg sm:h-44 md:h-80 md:rounded-xl ${img.colSpan}`}>
            <Image src={img.src} alt={img.alt} fill sizes="75vw" className="object-cover" style={{ objectPosition: `${img.x}% ${img.y}%` }} />
          </div>
        ))}
      </div>
    </section>
  );
}
