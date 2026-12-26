"use client";

import { useEffect, useRef, useState } from "react";
import { drawMug, fitMug, loadImage } from "@/lib/mugDraw";

export default function MugTryOn({ image, area, name }) {
  const canvas = useRef(null);
  const dragRef = useRef(null);
  const [mug, setMug] = useState(null);
  const [mine, setMine] = useState(null); // { photo, zoom, offset }; never uploaded
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    loadImage(image).then((picture) => current && setMug(picture), () => current && setError("The mug picture could not be loaded."));
    return () => (current = false);
  }, [image]);

  useEffect(() => {
    if (mug && canvas.current) drawMug(canvas.current, { mug, area, ...mine });
  }, [mug, area, mine]);

  async function choose(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    try {
      setMine({ photo: await createImageBitmap(file), zoom: 1, offset: { x: 0, y: 0 } });
    } catch {
      setError("That photo could not be shown. Try a JPG or PNG.");
    }
  }

  function drag(e) {
    const last = dragRef.current;
    if (!last || !mine) return;
    const ratio = e.currentTarget.width / e.currentTarget.clientWidth;
    const dx = (e.clientX - last.x) * ratio;
    const dy = (e.clientY - last.y) * ratio;
    dragRef.current = { x: e.clientX, y: e.clientY };
    setMine((m) => {
      const { spareX, spareY } = fitMug(mug, area, m.photo, m.zoom);
      const move = (value, pixels, spare) => (spare > 0 ? Math.max(-1, Math.min(1, value + pixels / spare)) : 0);
      return { ...m, offset: { x: move(m.offset.x, dx, spareX), y: move(m.offset.y, dy, spareY) } };
    });
  }

  return (
    <div>
      <canvas
        ref={canvas}
        role="img"
        aria-label={mine ? `Your photo on the ${name}` : name}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={drag}
        onPointerUp={() => (dragRef.current = null)}
        onPointerCancel={() => (dragRef.current = null)}
        className={`h-auto w-full rounded-xl bg-gray-100 ${mine ? "cursor-move touch-none" : ""}`}
      />

      {mine && (
        <>
          <label className="mt-4 flex items-center gap-3 text-sm text-gray-700">
            Zoom
            <input type="range" min="1" max="3" step="0.01" value={mine.zoom} onChange={(e) => setMine((m) => ({ ...m, zoom: Number(e.target.value) }))} className="w-full" />
          </label>
          <p className="mt-2 text-sm text-gray-500">Drag the picture to move it. The printed mug may crop slightly differently.</p>
        </>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <label className="btn-secondary min-h-11 cursor-pointer px-6 focus-within:outline-2 focus-within:outline-brand">
          {mine ? "Choose another photo" : "Try it with your photo"}
          <input type="file" accept="image/*" onChange={choose} className="sr-only" />
        </label>
        {mine && <button type="button" onClick={() => setMine(null)} className="link min-h-11 text-sm">Remove photo</button>}
        <span className="text-sm text-gray-500">Your photo stays on your device.</span>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}
