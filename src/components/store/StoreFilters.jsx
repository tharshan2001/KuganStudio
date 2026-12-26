"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { listUrl } from "@/lib/paginate";

const TYPES = [["", "All"], ["frame", "Frames"], ["mug", "Mugs"]];

// Choosing a filter reloads the list from the server, starting at page 1.
// Each choice is its own history entry, so Back undoes it.
export default function StoreFilters({ query, filters, total }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const show = (next) => start(() => router.push(listUrl("/store", next), { scroll: false }));
  const filtered = Object.entries(query).some(([key, value]) => key !== "sort" && value);

  // Category and size belong to frames, so choosing one moves to the Frames view
  const choose = (key, value) => show({ ...query, [key]: value, ...(value && (key === "category" || key === "size") && { type: "frame" }) });

  const select = (key, label, options, first) => (
    <label key={key} className="min-w-0 text-sm font-medium text-gray-700">
      {label}
      <select value={query[key]} onChange={(event) => choose(key, event.target.value)} className="field mt-1 block min-h-11 md:w-36">
        <option value="">{first}</option>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  );

  return (
    <div className="mb-4 space-y-3 lg:flex lg:flex-wrap lg:items-end lg:gap-4 lg:space-y-0">
      <div role="group" aria-label="Product type" className="flex gap-2">
        {TYPES.map(([value, words]) => (
          <button
            key={words}
            type="button"
            aria-pressed={query.type === value}
            onClick={() => show({ type: value, max: query.max, sort: query.sort })}
            className={`${query.type === value ? "btn-primary" : "btn-secondary"} min-h-11 flex-1 px-5 lg:flex-none`}
          >
            {words}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:items-end">
        {filters.map(([key, label, options]) => select(key, label, options, "All"))}
        {select("sort", "Sort by", [["low", "Price, low to high"], ["high", "Price, high to low"]], "Newest")}
      </div>
      <div className="flex items-center gap-4 lg:ml-auto">
        <p role="status" className="text-sm text-gray-500">{pending ? "Loading…" : `${total} ${total === 1 ? "item" : "items"}`}</p>
        {filtered && <button type="button" onClick={() => show({ sort: query.sort })} className="link min-h-11 text-sm">Clear filters</button>}
      </div>
    </div>
  );
}
