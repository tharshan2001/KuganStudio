import Link from "next/link";
import { listUrl } from "@/lib/paginate";

// The first, last and neighbouring pages, with null where pages are skipped
function numbers(page, pages) {
  const wanted = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  return wanted.flatMap((n, i) => (i && n - wanted[i - 1] > 1 ? [null, n] : [n]));
}

export default function Pagination({ page, pages, size, total, skip, path, query = {}, hash = "", param = "page", sticky = false }) {
  if (pages <= 1) return null;
  const href = (n) => listUrl(path, { ...query, [param]: n === 1 ? "" : n }) + hash;
  const base = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm font-medium";
  const link = `${base} border border-gray-200 bg-white text-gray-700 hover:bg-gray-50`;
  const step = (n, label, enabled) =>
    enabled ? <Link href={href(n)} className={link}>{label}</Link> : <span aria-disabled="true" className={`${base} text-gray-400`}>{label}</span>;

  return (
    // Sticky pages stay at the bottom of the screen, above the save bar when there is one
    <nav aria-label="Pages" className={`flex flex-wrap items-center justify-between gap-3 ${sticky ? "sticky bottom-[var(--save-bar,0px)] z-10 mt-4 rounded-lg border border-gray-200 bg-white px-3 py-2" : "mt-8"}`}>
      <p className={`text-sm text-gray-500 ${sticky ? "hidden sm:block" : ""}`}>Showing {skip + 1}–{Math.min(skip + size, total)} of {total}</p>
      <div className="flex items-center gap-1">
        {step(page - 1, "Previous", page > 1)}
        {/* Phones get the position in words, to keep the row short */}
        <span className="px-2 text-sm text-gray-500 sm:hidden">Page {page} of {pages}</span>
        <div className="hidden items-center gap-1 sm:flex">
          {numbers(page, pages).map((n, i) =>
            n === null ? (
              <span key={`gap-${i}`} className="px-1 text-gray-400">…</span>
            ) : (
              <Link key={n} href={href(n)} aria-current={n === page ? "page" : undefined} aria-label={`Page ${n}`} className={n === page ? `${base} bg-brand text-white` : link}>
                {n}
              </Link>
            )
          )}
        </div>
        {step(page + 1, "Next", page < pages)}
      </div>
    </nav>
  );
}
