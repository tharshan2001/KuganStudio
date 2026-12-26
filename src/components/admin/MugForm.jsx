"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SaveBar from "./SaveBar";
import { compress, upload } from "@/lib/upload";
import { DEFAULT_AREA, drawMug, loadImage } from "@/lib/mugDraw";
import { builtins } from "@/lib/content/builtins";

const EMPTY = { name: "", price: "", description: "", image: "", area: DEFAULT_AREA, inStock: true };
const SLIDERS = [["x", "Left edge", 0, 95], ["y", "Top edge", 0, 95], ["w", "Width", 5, 100], ["h", "Height", 5, 100], ["bend", "Curve", 0, 10]];

export default function MugForm({ mug }) {
  const router = useRouter();
  const canvas = useRef(null);
  const [saved, setSaved] = useState(mug ?? EMPTY);
  const [values, setValues] = useState(saved);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState(null);
  const dirty = JSON.stringify(values) !== JSON.stringify(saved);

  const set = (changes) => {
    setStatus(null);
    setValues((old) => ({ ...old, ...changes }));
  };

  // A sample photo on the mug shows where the customer's photo will sit
  useEffect(() => {
    if (!values.image) return;
    let current = true;
    Promise.all([loadImage(values.image), loadImage(builtins.walk)]).then(([picture, photo]) => {
      if (current && canvas.current) drawMug(canvas.current, { mug: picture, area: values.area, photo });
    });
    return () => (current = false);
  }, [values.image, values.area]);

  async function choose(e) {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    setStatus(null);
    setUploading(true);
    try {
      set({ image: await upload(await compress(file)) });
    } catch (err) {
      setStatus({ ok: false, message: err.message || "The photo could not be uploaded" });
    } finally {
      setUploading(false);
      input.value = "";
    }
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/mugs", {
        method: mug ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, id: mug?.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setSaved(values);
      setStatus({ ok: true, message: "Saved" });
      if (!mug) router.replace(`/admin/mugs/${data.id}`);
      else router.refresh();
    } catch (err) {
      setStatus({ ok: false, message: err.message || "The mug could not be saved" });
    } finally {
      setSaving(false);
    }
  }

  const label = "block text-sm font-medium text-gray-700";

  return (
    <form onSubmit={save} className="card space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Mug name<input value={values.name} onChange={(e) => set({ name: e.target.value })} required maxLength={100} className="field mt-1" /></label>
        <label className={label}>Price in rupees<input type="number" min="1" value={values.price} onChange={(e) => set({ price: e.target.value })} required className="field mt-1" /></label>
      </div>
      <label className={label}>Description<textarea rows={3} value={values.description} onChange={(e) => set({ description: e.target.value })} maxLength={1000} className="field mt-1" /></label>
      <label className={label}>
        Mug photo <span className="font-normal text-gray-400">a blank mug from the front, handle to the side</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={choose} disabled={uploading} className="field mt-1" />
      </label>
      {uploading && <p role="status" className="text-sm text-gray-500">Uploading…</p>}

      {values.image && (
        <div className="grid gap-6 md:grid-cols-2">
          <canvas ref={canvas} role="img" aria-label="Mug with a sample photo" className="h-auto w-full rounded-lg bg-gray-100" />
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-gray-700">Where the photo prints</legend>
            <p className="text-sm text-gray-500">Move the sliders until the sample photo sits on the mug.</p>
            {SLIDERS.map(([key, words, min, max]) => (
              <label key={key} className="flex min-h-11 items-center gap-3 text-sm">
                <span className="w-20 shrink-0">{words}</span>
                <input type="range" min={min} max={max} step="0.5" value={values.area[key]} onChange={(e) => set({ area: { ...values.area, [key]: Number(e.target.value) } })} className="w-full" />
              </label>
            ))}
          </fieldset>
        </div>
      )}

      <label className="flex min-h-11 items-center gap-3 text-sm">
        <input type="checkbox" checked={values.inStock} onChange={(e) => set({ inStock: e.target.checked })} className="h-5 w-5" />
        In stock
      </label>

      <SaveBar dirty={dirty} saving={saving} disabled={uploading} label={mug ? "Save mug" : "Add mug"} status={status} onDiscard={() => set(saved)}>
        <Link href="/admin/mugs" className="link text-sm">All mugs</Link>
      </SaveBar>
    </form>
  );
}
