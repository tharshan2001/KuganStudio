"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { listUrl } from "@/lib/paginate";

// Choosing a filter reloads the list from the server, starting at page 1
export default function FrameFilters({ query, filters, total }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const choose = (key, value) => start(() => router.replace(listUrl("/store", { ...query, [key]: value }), { scroll: false }));

  return (
    <div className="mb-10 flex flex-wrap items-end gap-4">
      {filters.map(([key, label, options]) => (
        <label key={key} className="text-sm font-medium text-gray-700">
          {label}
          <select value={query[key]} onChange={(event) => choose(key, event.target.value)} className="field mt-1 min-w-40">
            <option value="">All</option>
            {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
          </select>
        </label>
      ))}
      <p role="status" className="pb-2 text-sm text-gray-500">{pending ? "Loading…" : `${total} ${total === 1 ? "frame" : "frames"}`}</p>
    </div>
  );
}
