"use client";

import { useState } from "react";
import Photo from "@/components/Photo";
import Drawer from "./Drawer";

export const isMedia = (field) => field.type === "image" || field.type === "video";

// What still has to be filled in before the server will accept these fields
export function missing(fields, values) {
  for (const field of fields) {
    const value = values[field.key];
    if (isMedia(field)) {
      if (field.required && !value?.src) return `Needs a ${field.type === "video" ? "video" : "photo"}`;
      if (field.type === "image" && !field.decorative && value?.src && !value.alt) return "Needs a description";
    } else if (field.required && !value) return `Needs ${field.label.toLowerCase()}`;
  }
  return null;
}

function Thumb({ field, media, builtins }) {
  const url = media?.src?.startsWith("builtin:") ? builtins[media.src.slice(8)] : media?.src;
  const style = { objectPosition: `${media?.x ?? 50}% ${media?.y ?? 50}%` };
  return (
    <span className={`relative block h-14 w-20 shrink-0 overflow-hidden rounded-md ${field.asIs ? "bg-brand" : "bg-gray-100"}`}>
      {!url ? <span className="flex h-full items-center justify-center text-xs text-gray-500">None</span>
        : field.type === "video" ? <video src={url} muted preload="metadata" className="h-full w-full object-cover" style={style} />
        : <Photo src={url} alt="" sizes="80px" className={field.asIs ? "object-contain p-1" : "object-cover"} style={field.asIs ? undefined : style} />}
    </span>
  );
}

// One short line that opens its full editor in a side panel.
// children(onBusy) renders the panel, so uploads can hold it open.
export default function MediaRow({ title, subtitle, warning, field, media, builtins, open, setOpen, onBusy, controls, actions, children }) {
  const [uploads, setUploads] = useState(0);
  const track = (change) => {
    setUploads((count) => count + change);
    onBusy(change);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-gray-200 p-2.5">
      {field && <Thumb field={field} media={media} builtins={builtins} />}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-brand">{title}</p>
        {subtitle && <p className="truncate text-sm text-gray-500">{subtitle}</p>}
        {warning && <p className="text-sm font-medium text-amber-800">{warning}</p>}
      </div>
      <div className="flex items-center gap-1">
        {controls}
        <button type="button" onClick={() => setOpen(true)} aria-label={`Edit ${title}`} className="btn-secondary">Edit</button>
      </div>
      {open && (
        <Drawer title={title} busy={uploads > 0} onClose={() => setOpen(false)} actions={actions}>
          {children(track)}
        </Drawer>
      )}
    </div>
  );
}
