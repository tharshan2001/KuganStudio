"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import MediaField from "./MediaField";
import { sections } from "@/lib/content/schema";

const inputTypes = { tel: "tel", email: "email", url: "url" };

function TextField({ field, value, onChange }) {
  const props = { value: value ?? "", required: field.required, onChange: (e) => onChange(e.target.value), className: "field mt-1" };
  return (
    <label className="block text-sm font-medium text-gray-700">
      {field.label}
      {field.hint && <span className="ml-1 font-normal text-gray-400">{field.hint}</span>}
      {field.type === "textarea" ? <textarea {...props} rows={3} /> : <input {...props} type={inputTypes[field.type] ?? "text"} />}
    </label>
  );
}

// One field of any type. onChange takes an updater function.
function Field({ field, value, onChange, locked, builtins, original, onBusy }) {
  if (field.type === "image" || field.type === "video") {
    return <MediaField label={field.label} video={field.type === "video"} decorative={field.decorative} asIs={field.asIs} format={field.format} hint={field.hint} value={value} original={original} builtins={builtins} onChange={onChange} onBusy={onBusy} />;
  }
  if (field.type === "list") {
    return <ListField field={field} value={value} onChange={onChange} locked={locked} builtins={builtins} onBusy={onBusy} />;
  }
  if (field.type === "checkbox") {
    return (
      <label className="flex items-start gap-2 text-sm text-gray-700">
        <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(() => e.target.checked)} className="mt-1" />
        {field.label}
      </label>
    );
  }
  return <TextField field={field} value={value} onChange={(text) => onChange(() => text)} />;
}

function ListField({ field, value = [], onChange: change, locked, builtins, onBusy }) {
  const onChange = (update) => change((list) => update(list ?? []));
  const move = (from, to) =>
    onChange((list) => {
      const next = [...list];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });
  const setItem = (index, key) => (update) =>
    onChange((list) => list.map((item, i) => (i === index ? { ...item, [key]: update(item[key]) } : item)));
  const small = "text-sm font-medium disabled:opacity-30";

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-gray-700">{field.label}</legend>
      {value.map((item, index) => {
        // Long lists open one entry at a time
        const Row = field.collapse ? "details" : "div";
        const Title = field.collapse ? "summary" : "p";
        const name = item[field.titleKey];
        return (
          <Row key={index} className="space-y-4 rounded-lg border p-3">
            <Title className={`text-sm font-semibold text-brand ${field.collapse ? "cursor-pointer py-1" : ""}`}>
              <span className="capitalize">{field.itemName}</span> {index + 1}
              {name && <span className="font-normal text-gray-500"> · {name}</span>}
            </Title>
            {field.fields.map((sub) => (
              <Field key={sub.key} field={sub} value={item[sub.key]} onChange={setItem(index, sub.key)} locked={locked} builtins={builtins} onBusy={onBusy} />
            ))}
            {/* Rows cannot move while a file is uploading into one of them */}
            <div className="flex gap-4">
              <button type="button" className={`${small} text-gray-600`} disabled={locked || index === 0} onClick={() => move(index, index - 1)}>Move up</button>
              <button type="button" className={`${small} text-gray-600`} disabled={locked || index === value.length - 1} onClick={() => move(index, index + 1)}>Move down</button>
              <button type="button" className={`${small} text-red-600`} disabled={locked || value.length <= (field.min ?? 0)} onClick={() => onChange((list) => list.filter((_, i) => i !== index))}>Remove</button>
            </div>
          </Row>
        );
      })}
      <button type="button" className="btn-secondary" disabled={value.length >= (field.max ?? 50)} onClick={() => onChange((list) => [...list, {}])}>Add {field.itemName}</button>
    </fieldset>
  );
}

export default function ContentForm({ section, initial, originals, builtins }) {
  const router = useRouter();
  const { fields, view } = sections[section];
  const [values, setValues] = useState(initial);
  const [uploads, setUploads] = useState(0);
  const uploading = uploads > 0;
  const addUpload = (change) => setUploads((count) => count + change);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null); // { ok, message }

  const set = (key) => (update) => {
    setStatus(null);
    setValues((old) => ({ ...old, [key]: update(old[key]) }));
  };

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const res = await fetch(`/api/content/${section}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setStatus({ ok: true, message: "Saved. The website is updated." });
      router.refresh();
    } catch (err) {
      setStatus({ ok: false, message: err.message || "Could not save" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} noValidate className="card max-w-3xl space-y-5 md:p-6">
      {fields.map((field) => (
        <Fragment key={field.key}>
          {field.group && <h2 className="title-card border-t pt-5">{field.group}</h2>}
          <Field field={field} value={values[field.key]} onChange={set(field.key)} original={originals[field.key]} builtins={builtins} locked={uploading} onBusy={addUpload} />
        </Fragment>
      ))}

      {status && (
        <p role="status" className={`rounded-lg p-3 text-sm ${status.ok ? "bg-green-100 text-green-800" : "bg-red-100 text-red-700"}`}>{status.message}</p>
      )}

      <div className="flex items-center gap-4">
        <button type="submit" disabled={saving || uploading} className="btn-primary">{saving ? "Saving…" : "Save"}</button>
        <a href={view} target="_blank" rel="noreferrer" className="link text-sm">See the page</a>
      </div>
    </form>
  );
}
