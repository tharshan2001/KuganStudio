"use client";

import { useEffect, useRef } from "react";

// A panel from the right. The native dialog keeps the keyboard inside it.
export default function Drawer({ title, onClose, busy, actions, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  // A panel holding an upload stays open, so its result or error is seen
  const close = () => !busy && onClose();

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === ref.current && close()}
      onKeyDown={(e) => {
        // Enter must not publish the page from inside the panel
        if (e.key === "Enter" && e.target.tagName === "INPUT") e.preventDefault();
      }}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-0 backdrop:bg-gray-900/40 open:flex open:flex-col"
    >
      <div className="flex items-center justify-between gap-3 border-b border-gray-200 px-5 py-3">
        <h2 className="title-card">{title}</h2>
        <button type="button" onClick={close} disabled={busy} className="btn text-gray-600 hover:bg-gray-50">Close</button>
      </div>
      <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-5">{children}</div>
      <div className="flex items-center justify-between gap-3 border-t border-gray-200 px-5 py-3">
        <div>{actions}</div>
        <button type="button" onClick={close} disabled={busy} className="btn-primary">{busy ? "Uploading…" : "Done"}</button>
      </div>
    </dialog>
  );
}
