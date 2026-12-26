"use client";

import { useRef, useState } from "react";
import { ArrowsPointingOutIcon, ChevronLeftIcon, ChevronRightIcon, XMarkIcon } from "@heroicons/react/24/outline";

// Shows an album one spread at a time, with a fold down the middle
export default function AlbumViewer({ spreads, title }) {
  const [index, setIndex] = useState(0);
  const full = useRef(null);
  const touch = useRef(null);
  const last = spreads.length - 1;
  const go = (step) => setIndex((old) => Math.min(last, Math.max(0, old + step)));

  const keys = (e) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };
  const swipe = {
    onTouchStart: (e) => (touch.current = e.touches[0].clientX),
    onTouchEnd: (e) => {
      const moved = e.changedTouches[0].clientX - touch.current;
      if (Math.abs(moved) > 40) go(moved < 0 ? 1 : -1);
    },
  };

  const spread = (className) => (
    <div className={`relative mx-auto w-fit ${className ?? ""}`} {...swipe}>
      {/* eslint-disable-next-line @next/next/no-img-element -- each spread keeps its own shape */}
      <img src={spreads[index]} alt={`${title}, spread ${index + 1}`} className="max-h-[75vh] w-auto max-w-full rounded-sm shadow-lg" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/20 to-transparent" />
    </div>
  );

  const button = "btn-secondary min-h-11 min-w-11 px-3 disabled:opacity-40";
  const controls = (extra) => (
    <div className="flex items-center justify-center gap-4">
      <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous spread" className={button}><ChevronLeftIcon className="h-5 w-5" /></button>
      <p aria-live="polite" className="min-w-32 text-center text-sm tabular-nums">Spread {index + 1} of {spreads.length}</p>
      <button type="button" onClick={() => go(1)} disabled={index === last} aria-label="Next spread" className={button}><ChevronRightIcon className="h-5 w-5" /></button>
      {extra}
    </div>
  );

  return (
    <div onKeyDown={keys} className="space-y-4">
      <button type="button" onClick={() => full.current.showModal()} aria-label="View full screen" className="block w-full">
        {spread()}
      </button>
      {controls(
        <button type="button" onClick={() => full.current.showModal()} aria-label="View full screen" className={button}><ArrowsPointingOutIcon className="h-5 w-5" /></button>
      )}
      {/* The next spread is fetched ahead, so turning the page is quick */}
      {index < last && <link rel="prefetch" as="image" href={spreads[index + 1]} />}

      <dialog ref={full} aria-label={`${title}, full screen`} className="m-0 h-dvh max-h-none w-screen max-w-none bg-white p-4 backdrop:bg-black">
        <div className="flex h-full flex-col justify-center gap-4">
          <button type="button" onClick={() => full.current.close()} aria-label="Close full screen" className={`${button} absolute right-4 top-4`}><XMarkIcon className="h-5 w-5" /></button>
          {spread()}
          {controls()}
        </div>
      </dialog>
    </div>
  );
}
