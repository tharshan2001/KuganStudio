"use client";

import { useState } from "react";
import Photo from "@/components/Photo";
import { compress, upload } from "@/lib/upload";

const MAX_VIDEO = 4 * 1024 * 1024;

// A photo or video, and the point that must stay visible when it is cropped.
// onChange takes an updater, so a slow upload never overwrites newer edits.
export default function MediaField({ label, video = false, decorative = false, asIs = false, format, hint, value, original, builtins, onChange, onBusy }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const media = value ?? { src: "", alt: "", x: 50, y: 50 };
  const url = media.src?.startsWith("builtin:") ? builtins[media.src.slice(8)] : media.src;
  const position = `${media.x}% ${media.y}%`;

  const set = (changes) => onChange((old) => ({ ...(old ?? media), ...changes }));

  async function choose(e) {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    setError("");
    setBusy(true);
    onBusy(1);
    try {
      if (video && file.size > MAX_VIDEO) throw new Error("The video must be under 4 MB");
      set({ src: await upload(video || asIs ? file : await compress(file), format), x: 50, y: 50 });
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setBusy(false);
      onBusy(-1);
      input.value = "";
    }
  }

  function pick(e) {
    // Keyboard "clicks" carry no position
    if (!e.detail) return;
    const box = e.currentTarget.getBoundingClientRect();
    set({ x: Math.round(((e.clientX - box.left) / box.width) * 100), y: Math.round(((e.clientY - box.top) / box.height) * 100) });
  }

  const preview = (className, style) =>
    video ? (
      <video src={url} muted loop autoPlay playsInline className={className} style={style} />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element -- the whole photo at its own shape
      <img src={url} alt="" className={className} style={style} />
    );

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-gray-700">{label}</legend>

      {/* Logos and icons are shown whole, on the navy they sit on */}
      {url && asIs && (
        // eslint-disable-next-line @next/next/no-img-element -- the file exactly as uploaded
        <img src={url} alt="" className="h-20 max-w-full rounded bg-brand p-2" />
      )}

      {url && !asIs && (
        <>
          <p className="text-sm text-gray-500">Tap the face or the part that must always stay in view.</p>
          <button type="button" onClick={pick} aria-label="Set the point to keep in view" className="relative block max-w-sm cursor-crosshair">
            {preview("block w-full rounded border")}
            <span style={{ left: `${media.x}%`, top: `${media.y}%` }} className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-accent shadow" />
          </button>

          <div className="flex items-end gap-4">
            {[["Wide crop", "h-20 w-40"], ["Tall crop", "h-32 w-20"]].map(([name, size]) => (
              <figure key={name}>
                <div className={`relative overflow-hidden rounded border ${size}`}>
                  {video
                    ? preview("h-full w-full object-cover", { objectPosition: position })
                    : <Photo src={url} alt="" sizes="160px" className="object-cover" style={{ objectPosition: position }} />}
                </div>
                <figcaption className="mt-1 text-xs text-gray-500">{name}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}

      <label className="block text-sm font-medium text-gray-700">
        {video ? "Upload a new video" : "Upload a new photo"}
        {video && <span className="ml-1 font-normal text-gray-400">MP4, up to 4 MB, plays without sound</span>}
        {hint && <span className="ml-1 font-normal text-gray-400">{hint}</span>}
        <input type="file" accept={video ? "video/mp4" : "image/jpeg,image/png,image/webp"} onChange={choose} disabled={busy} className="field mt-1" />
      </label>
      {busy && <p className="text-sm text-gray-500">Uploading…</p>}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {original && media.src !== original.src && (
        <button type="button" onClick={() => onChange(() => original)} className="text-sm font-medium text-brand">Restore original {video ? "video" : "photo"}</button>
      )}

      {!video && !decorative && (
        <label className="block text-sm font-medium text-gray-700">
          Description <span className="font-normal text-gray-400">for people who cannot see the photo</span>
          <input value={media.alt} onChange={(e) => set({ alt: e.target.value })} required className="field mt-1" />
        </label>
      )}
    </fieldset>
  );
}
