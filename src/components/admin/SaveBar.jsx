"use client";

import { useEffect, useRef } from "react";

const LEAVE = "You have unsaved changes. Leave without saving them?";

// Asks before unsaved work is lost: closing or reloading the tab, and following a link
function useLeaveWarning(dirty) {
  useEffect(() => {
    if (!dirty) return;
    const unload = (e) => e.preventDefault();
    const click = (e) => {
      const link = e.target.closest?.("a[href]");
      // Links that open elsewhere leave this form where it is
      if (!link || link.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (window.confirm(LEAVE)) window.removeEventListener("beforeunload", unload);
      else {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", unload);
    // Capture, so this runs before the router follows the link
    document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("beforeunload", unload);
      document.removeEventListener("click", click, true);
    };
  }, [dirty]);
}

// Stays at the bottom of the screen while the form is scrolled
export default function SaveBar({ dirty, saving, disabled, label, status, onDiscard, children }) {
  useLeaveWarning(dirty);

  // Tells the form how tall the bar is, so other sticky rows can sit above it
  const bar = useRef(null);
  useEffect(() => {
    const element = bar.current;
    const observer = new ResizeObserver(() => element.parentElement.style.setProperty("--save-bar", `${element.offsetHeight}px`));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={bar} className="sticky bottom-0 z-20 -mx-5 -mb-5 space-y-2 rounded-b-xl border-t border-gray-200 bg-white px-5 py-3 md:-mx-6 md:-mb-6 md:px-6">
      {status && (
        <p role="status" className={`rounded-lg p-3 text-sm ${status.ok ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>{status.message}</p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-sm">
          {dirty
            ? <span className="rounded-full bg-amber-100 px-2.5 py-1 font-medium text-amber-800">Unsaved changes</span>
            : <span className="text-gray-500">No changes to save</span>}
          {children}
        </div>
        <div className="flex items-center gap-2">
          {dirty && onDiscard && (
            <button type="button" onClick={onDiscard} disabled={saving} className="btn text-brand hover:bg-gray-50">Discard</button>
          )}
          <button type="submit" disabled={saving || disabled} className="btn-primary">{saving ? "Saving…" : label}</button>
        </div>
      </div>
    </div>
  );
}
