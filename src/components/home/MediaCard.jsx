"use client";

import Image from "next/image";
import LazyVideo from "./LazyVideo";

// Each tile's shape, in the order of the images
const shapes = [
  "col-span-3 row-span-4",
  "col-span-2 row-span-2 col-start-4",
  "col-span-3 row-span-2 row-start-5",
  "col-span-2 row-span-4 col-start-4 row-start-3",
];

const tile = "photo-zoom relative overflow-hidden rounded-xl";

export default function MediaCard({ heading, images }) {
  return (
    <section className="container-page section">
      <h2 className="title-section mb-10">{heading}</h2>

      <div className="grid h-[500px] grid-cols-5 grid-rows-6 gap-3 md:h-[600px] md:gap-4">
        {images.map((item, i) => (
          <div key={i} className={`${tile} ${shapes[i]}`}>
            {item.type === "video" ? (
              <LazyVideo src={item.src} position={`${item.x}% ${item.y}%`} />
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 690px, 60vw"
                className="object-cover"
                style={{ objectPosition: `${item.x}% ${item.y}%` }}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
