"use client";

import { useEffect, useRef, useState } from "react";
import Photo from "@/components/Photo";
import { findOpening } from "@/lib/frameOpening";

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

// How big the visitor's photo is drawn, and how much spills past the frame window
function fit({ art, photo, zoom }) {
  const { opening } = art;
  const scale = Math.max(opening.width / photo.width, opening.height / photo.height) * zoom;
  const width = photo.width * scale;
  const height = photo.height * scale;
  return { width, height, spareX: (width - opening.width) / 2, spareY: (height - opening.height) / 2 };
}

// The visitor's photo inside the frame cut-out
function Framed({ mine, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const { art, photo, offset } = mine;
    const { image, opening } = art;
    const canvas = ref.current;
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    const { width, height, spareX, spareY } = fit(mine);
    ctx.save();
    ctx.beginPath();
    ctx.rect(opening.x - 2, opening.y - 2, opening.width + 4, opening.height + 4);
    ctx.clip();
    ctx.drawImage(photo, opening.x - spareX + offset.x * spareX - 2, opening.y - spareY + offset.y * spareY - 2, width + 4, height + 4);
    ctx.restore();
    ctx.drawImage(image, 0, 0);
  }, [mine]);

  return <canvas ref={ref} {...props} />;
}

export default function FrameGallery({ images, name, tryImage }) {
  const [selected, setSelected] = useState(0);
  const [mine, setMine] = useState(null); // { art, photo, zoom, offset }; never uploaded
  const [error, setError] = useState("");
  const dragRef = useRef(null);
  const showMine = mine && selected === "mine";

  async function choose(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    try {
      const photo = await createImageBitmap(file);
      let art = mine?.art;
      if (!art) {
        const image = await loadImage(tryImage);
        const opening = findOpening(image);
        if (!opening) throw new Error("no opening");
        art = { image, opening };
      }
      setMine({ art, photo, zoom: 1, offset: { x: 0, y: 0 } });
      setSelected("mine");
    } catch {
      setError("That photo could not be shown. Try a JPG or PNG.");
    }
  }

  function drag(e) {
    const last = dragRef.current;
    if (!last) return;
    const canvas = e.currentTarget;
    // The canvas is letterboxed inside the square, so the larger ratio is the true one
    const ratio = Math.max(canvas.width / canvas.clientWidth, canvas.height / canvas.clientHeight);
    const dx = (e.clientX - last.x) * ratio;
    const dy = (e.clientY - last.y) * ratio;
    dragRef.current = { x: e.clientX, y: e.clientY };
    setMine((m) => {
      const { spareX, spareY } = fit(m);
      const move = (value, pixels, spare) => (spare > 0 ? Math.max(-1, Math.min(1, value + pixels / spare)) : 0);
      return { ...m, offset: { x: move(m.offset.x, dx, spareX), y: move(m.offset.y, dy, spareY) } };
    });
  }

  const thumb = (active) => `relative h-20 w-20 overflow-hidden rounded border-2 ${active ? "border-brand" : "border-transparent"}`;

  return (
    <div>
      <div className="relative aspect-square w-full rounded-xl bg-gray-100">
        {showMine ? (
          <Framed
            mine={mine}
            role="img"
            aria-label={`Your photo in the ${name} frame`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={drag}
            onPointerUp={() => (dragRef.current = null)}
            onPointerCancel={() => (dragRef.current = null)}
            className="absolute inset-0 h-full w-full cursor-move touch-none object-contain p-4"
          />
        ) : images.length ? (
          <Photo src={images[selected === "mine" ? 0 : selected]} alt={name} priority sizes="(min-width: 768px) 50vw, 100vw" className="rounded-xl object-contain" />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500">No photo yet</div>
        )}
      </div>

      {(images.length > 1 || mine) && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((url, index) => (
            <button key={url} type="button" onClick={() => setSelected(index)} aria-label={`Show photo ${index + 1}`} aria-pressed={index === selected} className={thumb(index === selected)}>
              <Photo src={url} alt="" sizes="80px" className="object-cover" />
            </button>
          ))}
          {mine && (
            <button type="button" onClick={() => setSelected("mine")} aria-label="Show your photo" aria-pressed={showMine} className={`${thumb(showMine)} bg-gray-100`}>
              <Framed mine={mine} className="h-full w-full object-contain" />
            </button>
          )}
        </div>
      )}

      {showMine && (
        <>
          <label className="mt-4 flex items-center gap-3 text-sm text-gray-700">
            Zoom
            <input type="range" min="1" max="3" step="0.01" value={mine.zoom} onChange={(e) => setMine((m) => ({ ...m, zoom: Number(e.target.value) }))} className="w-full" />
          </label>
          <p className="mt-2 text-sm text-gray-500">Drag the picture to move it. The printed frame may crop slightly differently.</p>
        </>
      )}

      {tryImage && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <label className="btn-secondary min-h-11 cursor-pointer px-6 focus-within:outline-2 focus-within:outline-brand">
            {mine ? "Choose another photo" : "Try it with your photo"}
            <input type="file" accept="image/*" onChange={choose} className="sr-only" />
          </label>
          <span className="text-sm text-gray-500">Your photo stays on your device.</span>
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}
