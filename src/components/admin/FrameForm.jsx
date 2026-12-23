"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Photo from "@/components/Photo";

const MAX_SIDE = 1600;

// Shrink a photo in the browser before upload, so pages stay fast.
async function compress(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85)
  );
  return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", {
    type: "image/jpeg",
  });
}

const toList = (text) =>
  text.split(",").map((item) => item.trim()).filter(Boolean);

const toSpecs = (text) =>
  Object.fromEntries(
    text
      .split("\n")
      .map((line) => {
        const [key, ...rest] = line.split(":");
        return [key.trim(), rest.join(":").trim()];
      })
      .filter(([key, value]) => key && value)
  );

const inputClass = "field mt-1";

function Field({ label, hint, children }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}
      {hint && <span className="ml-1 font-normal text-gray-400">{hint}</span>}
      {children}
    </label>
  );
}

export default function FrameForm({ frame }) {
  const router = useRouter();
  const [values, setValues] = useState({
    name: frame?.name ?? "",
    category: frame?.category ?? "",
    brand: frame?.brand ?? "",
    description: frame?.description ?? "",
    sizes: (frame?.sizes ?? []).join(", "),
    displayTypes: (frame?.displayTypes ?? []).join(", "),
    matTypes: (frame?.matTypes ?? []).join(", "),
    currentPrice: frame?.pricing?.currentPrice ?? "",
    discountPrice: frame?.pricing?.discountPrice ?? "",
    specifications: Object.entries(frame?.specifications ?? {})
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n"),
    inStock: frame?.availability?.inStock ?? true,
    customizable: frame?.availability?.customizable ?? true,
  });
  const [images, setImages] = useState(frame?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const bind = (key) => ({
    value: values[key],
    onChange: (e) => setValues((v) => ({ ...v, [key]: e.target.value })),
    className: inputClass,
  });

  const check = (key) => ({
    type: "checkbox",
    checked: values[key],
    onChange: (e) => setValues((v) => ({ ...v, [key]: e.target.checked })),
  });

  async function handleFiles(e) {
    const input = e.target;
    const files = [...input.files];
    setError("");
    setUploading(true);
    try {
      for (const file of files) {
        const body = new FormData();
        body.append("file", await compress(file));
        const res = await fetch("/api/images", { method: "POST", body });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        setImages((list) => [...list, data.url]);
      }
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
      input.value = "";
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const currentPrice = Number(values.currentPrice);
    const discountPrice = values.discountPrice === "" ? null : Number(values.discountPrice);
    if (discountPrice !== null && discountPrice >= currentPrice) {
      setError("Discount price must be lower than the price");
      return;
    }

    const common = {
      name: values.name,
      category: values.category,
      brand: values.brand,
      description: values.description,
      sizes: toList(values.sizes),
      displayTypes: toList(values.displayTypes),
      matTypes: toList(values.matTypes),
      specifications: toSpecs(values.specifications),
      images,
    };
    const { inStock, customizable } = values;
    const body = frame
      ? {
          id: frame._id,
          updates: {
            ...common,
            pricing: { currentPrice, discountPrice },
            availability: { inStock, customizable },
          },
        }
      : { ...common, currentPrice, discountPrice, inStock, customizable };

    setSaving(true);
    try {
      const res = await fetch("/api/frames", {
        method: frame ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      router.push("/admin/frames");
      router.refresh();
    } catch (err) {
      setError(err.message || "Could not save the frame");
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card max-w-3xl space-y-4 md:p-6"
    >

      <Field label="Name">
        <input {...bind("name")} required />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Price (Rs.)">
          <input {...bind("currentPrice")} type="number" min="1" step="any" required />
        </Field>
        <Field label="Discount price (Rs.)" hint="optional">
          <input {...bind("discountPrice")} type="number" min="1" step="any" />
        </Field>
        <Field label="Category">
          <input {...bind("category")} />
        </Field>
        <Field label="Brand">
          <input {...bind("brand")} />
        </Field>
      </div>
      <Field label="Description">
        <textarea {...bind("description")} rows={3} />
      </Field>
      <Field label="Sizes" hint="separate with commas">
        <input {...bind("sizes")} />
      </Field>
      <Field label="Display types" hint="separate with commas">
        <input {...bind("displayTypes")} />
      </Field>
      <Field label="Mat types" hint="separate with commas">
        <input {...bind("matTypes")} />
      </Field>
      <Field label="Specifications" hint="one per line, like weight: 3kg">
        <textarea {...bind("specifications")} rows={3} />
      </Field>

      <div>
        <Field label="Photos" hint="the first one is the main photo">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleFiles}
            disabled={uploading}
            className={inputClass}
          />
        </Field>
        {uploading && <p className="mt-2 text-sm text-gray-500">Uploading…</p>}
        <ul className="mt-3 flex flex-wrap gap-3">
          {images.map((url) => (
            <li key={url} className="w-24">
              <div className="relative h-24 w-24">
                <Photo src={url} alt="" sizes="96px" className="rounded border object-cover" />
              </div>
              <button
                type="button"
                onClick={() => setImages((list) => list.filter((item) => item !== url))}
                className="mt-1 text-sm text-red-600"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-6 text-sm">
        <label className="flex items-center gap-2">
          <input {...check("inStock")} /> In stock
        </label>
        <label className="flex items-center gap-2">
          <input {...check("customizable")} /> Customizable
        </label>
      </div>

      {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-sm text-red-700">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving || uploading}
          className="btn-primary"
        >
          {saving ? "Saving…" : "Save frame"}
        </button>
        <Link href="/admin/frames" className="text-sm text-gray-600">Cancel</Link>
      </div>
    </form>
  );
}
