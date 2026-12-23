"use client";

import { useState } from "react";
import FrameCard from "./FrameCard";

const unique = (values) => [...new Set(values.filter(Boolean))].sort();
const priceOf = (frame) => frame.pricing?.discountPrice ?? frame.pricing?.currentPrice ?? 0;

export default function FrameBrowser({ frames }) {
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const categories = unique(frames.map((frame) => frame.category));
  const sizes = unique(frames.flatMap((frame) => frame.sizes ?? []));

  const shown = frames.filter(
    (frame) =>
      (!category || frame.category === category) &&
      (!size || frame.sizes?.includes(size)) &&
      (!maxPrice || priceOf(frame) <= Number(maxPrice))
  );

  const select = (label, value, setValue, options) => (
    <label className="text-sm font-medium text-gray-700">
      {label}
      <select value={value} onChange={(event) => setValue(event.target.value)} className="field mt-1 min-w-40">
        <option value="">All</option>
        {options.map(([optionValue, text]) => <option key={optionValue} value={optionValue}>{text}</option>)}
      </select>
    </label>
  );

  return (
    <section className="container-page section-compact" aria-label="Frames">
      <div className="mb-10 flex flex-wrap items-end gap-4">
        {select("Category", category, setCategory, categories.map((name) => [name, name]))}
        {sizes.length > 0 && select("Size", size, setSize, sizes.map((name) => [name, name]))}
        {select("Price up to", maxPrice, setMaxPrice, [500, 1000, 2500, 5000].map((n) => [n, `Rs. ${n}`]))}
        <p role="status" className="pb-2 text-sm text-gray-500">{shown.length} of {frames.length} frames</p>
      </div>
      {shown.length ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((frame) => <FrameCard key={frame._id} frame={frame} />)}
        </div>
      ) : (
        <p className="py-10 text-center text-gray-500">No frames match. Try a wider choice.</p>
      )}
    </section>
  );
}
