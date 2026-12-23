"use client";

import { useState } from "react";
import Photo from "@/components/Photo";

export default function FrameGallery({ images, name }) {
  const [selected, setSelected] = useState(0);

  if (!images.length) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl bg-gray-100 text-gray-500">
        No photo yet
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-square w-full rounded-xl bg-gray-100">
        <Photo src={images[selected]} alt={name} priority sizes="(min-width: 768px) 50vw, 100vw" className="rounded-xl object-contain" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((url, index) => (
            <button
              key={url}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === selected}
              className={`relative h-20 w-20 overflow-hidden rounded border-2 ${index === selected ? "border-brand" : "border-transparent"}`}
            >
              <Photo src={url} alt="" sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
