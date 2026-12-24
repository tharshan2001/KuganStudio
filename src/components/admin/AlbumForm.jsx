"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Photo from "@/components/Photo";
import SaveBar from "./SaveBar";
import { compress, upload } from "@/lib/upload";

const EMPTY = { title: "", occasion: "", spreads: [], cover: "", published: false, consent: false };

export default function AlbumForm({ album, occasions, max }) {
  const router = useRouter();
  const [saved, setSaved] = useState(album ?? EMPTY);
  const [values, setValues] = useState(saved);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState("");
  const [status, setStatus] = useState(null);
  const dirty = JSON.stringify(values) !== JSON.stringify(saved);
  const cover = values.spreads.includes(values.cover) ? values.cover : values.spreads[0];

  const set = (changes) => {
    setStatus(null);
    setValues((old) => ({ ...old, ...changes }));
  };
  const setSpreads = (change) => setValues((old) => ({ ...old, spreads: change(old.spreads) }));

  // One at a time, in file name order, so the pages stay in order
  async function add(e) {
    const input = e.target;
    const all = [...input.files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    const files = all.slice(0, max - values.spreads.length);
    const failed = all.slice(files.length).map((file) => file.name);
    setStatus(null);
    for (const [i, file] of files.entries()) {
      setProgress(`Uploading ${i + 1} of ${files.length}…`);
      try {
        const url = await upload(await compress(file));
        setSpreads((spreads) => [...spreads, url]);
      } catch {
        failed.push(file.name);
      }
    }
    if (failed.length) setStatus({ ok: false, message: `Not added: ${failed.join(", ")}` });
    setProgress("");
    input.value = "";
  }

  function move(from, to) {
    setSpreads((spreads) => {
      const next = [...spreads];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch("/api/albums", {
        method: album ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, id: album?.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setSaved(values);
      setStatus({ ok: true, message: "Saved" });
      if (!album) router.replace(`/admin/albums/${data.id}`);
      else router.refresh();
    } catch (err) {
      setStatus({ ok: false, message: err.message || "The album could not be saved" });
    } finally {
      setSaving(false);
    }
  }

  const label = "block text-sm font-medium text-gray-700";
  const small = "btn-secondary min-h-11 min-w-11 px-3 text-sm disabled:opacity-40";

  return (
    <form onSubmit={save} className="card space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Album name<input value={values.title} onChange={(e) => set({ title: e.target.value })} required maxLength={100} placeholder="Family name or title" className="field mt-1" /></label>
        <label className={label}>
          Occasion
          <select value={values.occasion} onChange={(e) => set({ occasion: e.target.value })} className="field mt-1">
            <option value="">None</option>
            {[...new Set([...occasions, values.occasion])].filter(Boolean).map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>

      <label className={label}>
        Add spreads <span className="font-normal text-gray-400">select all the exported pages together; they are added in file name order</span>
        <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={add} disabled={Boolean(progress)} className="field mt-1" />
      </label>
      {progress && <p role="status" className="text-sm text-gray-500">{progress}</p>}

      {values.spreads.length > 0 && (
        <ol className="grid gap-4 md:grid-cols-2">
          {values.spreads.map((url, i) => (
            <li key={url} className="rounded-lg border border-gray-200 p-3">
              <div className="relative aspect-[5/2] bg-gray-100">
                <Photo src={url} alt={`Spread ${i + 1}`} sizes="(min-width: 768px) 400px, 100vw" className="object-contain" />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="mr-auto text-sm font-medium">Spread {i + 1}</span>
                <button type="button" onClick={() => set({ cover: url })} aria-pressed={url === cover} className={small}>{url === cover ? "✓ Cover" : "Use as cover"}</button>
                <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0} aria-label={`Move spread ${i + 1} earlier`} className={small}>↑</button>
                <button type="button" onClick={() => move(i, i + 1)} disabled={i === values.spreads.length - 1} aria-label={`Move spread ${i + 1} later`} className={small}>↓</button>
                <button type="button" onClick={() => setSpreads((spreads) => spreads.filter((other) => other !== url))} aria-label={`Remove spread ${i + 1}`} className={`${small} text-red-600`}>Remove</button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-gray-700">Show on the website</legend>
        {[["consent", "The family agreed to show these photos"], ["published", "Published"]].map(([key, words]) => (
          <label key={key} className="flex min-h-11 items-center gap-3 text-sm">
            <input type="checkbox" checked={values[key]} onChange={(e) => set({ [key]: e.target.checked })} className="h-5 w-5" />
            {words}
          </label>
        ))}
      </fieldset>

      <SaveBar dirty={dirty} saving={saving} disabled={Boolean(progress)} label={album ? "Save album" : "Add album"} status={status} onDiscard={() => set(saved)}>
        <Link href="/admin/albums" className="link text-sm">All albums</Link>
      </SaveBar>
    </form>
  );
}
