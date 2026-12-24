"use client";

import { Fragment, useState } from "react";
import { useRouter } from "next/navigation";
import MediaField from "./MediaField";
import MediaRow, { isMedia, missing } from "./MediaRow";
import SaveBar from "./SaveBar";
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

// A single photo or video: a short line, with the full editor in the side panel
function SingleMedia({ field, value, onChange, builtins, original, onBusy }) {
  const [open, setOpen] = useState(false);
  return (
    <MediaRow title={field.label} warning={missing([field], { [field.key]: value })} field={field} media={value} builtins={builtins} open={open} setOpen={setOpen} onBusy={onBusy}>
      {(track) => <MediaField label={field.label} video={field.type === "video"} decorative={field.decorative} asIs={field.asIs} format={field.format} hint={field.hint} value={value} original={original} builtins={builtins} onChange={onChange} onBusy={track} />}
    </MediaRow>
  );
}

// One field of any type. onChange takes an updater function.
function Field({ field, value, onChange, locked, builtins, original, onBusy, inPanel }) {
  if (isMedia(field) && !inPanel) return <SingleMedia field={field} value={value} onChange={onChange} builtins={builtins} original={original} onBusy={onBusy} />;
  if (isMedia(field)) {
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
  // Lists with photos show one line per entry and edit it in the side panel
  const photo = field.fields.find(isMedia);
  const [openItem, setOpenItem] = useState(null);
  const titleKey = field.titleKey ?? field.fields.find((sub) => !isMedia(sub))?.key;
  const atMax = value.length >= (field.max ?? 50);
  const add = () => {
    onChange((list) => [...list, {}]);
    if (photo) setOpenItem(value.length);
  };
  const remove = (index) => onChange((list) => list.filter((_, i) => i !== index));

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-gray-700">{field.label}</legend>
      {photo && value.map((item, index) => {
        const title = `${field.itemName[0].toUpperCase()}${field.itemName.slice(1)} ${index + 1}`;
        const arrow = "btn px-2 text-gray-600 hover:bg-gray-50 disabled:opacity-30";
        return (
          <MediaRow
            key={index}
            title={title}
            subtitle={item[titleKey]}
            warning={missing(field.fields, item)}
            field={photo}
            media={item[photo.key]}
            builtins={builtins}
            open={openItem === index}
            setOpen={(open) => setOpenItem(open ? index : null)}
            onBusy={onBusy}
            controls={
              <>
                <button type="button" aria-label={`Move ${title} up`} className={arrow} disabled={locked || index === 0} onClick={() => move(index, index - 1)}>↑</button>
                <button type="button" aria-label={`Move ${title} down`} className={arrow} disabled={locked || index === value.length - 1} onClick={() => move(index, index + 1)}>↓</button>
              </>
            }
            actions={
              <button
                type="button"
                className={`${small} text-red-600`}
                disabled={locked || value.length <= (field.min ?? 0)}
                onClick={() => {
                  if (!window.confirm(`Remove ${title}?`)) return;
                  setOpenItem(null);
                  remove(index);
                }}
              >
                Remove {field.itemName}
              </button>
            }
          >
            {(track) => field.fields.map((sub) => (
              <Field key={sub.key} field={sub} value={item[sub.key]} onChange={setItem(index, sub.key)} locked={locked} builtins={builtins} onBusy={track} inPanel />
            ))}
          </MediaRow>
        );
      })}
      {!photo && value.map((item, index) => {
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
              <button type="button" className={`${small} text-red-600`} disabled={locked || value.length <= (field.min ?? 0)} onClick={() => remove(index)}>Remove</button>
            </div>
          </Row>
        );
      })}
      <button type="button" className="btn-secondary" disabled={atMax} onClick={add}>Add {field.itemName}</button>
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
  const [saved, setSaved] = useState(initial);
  const dirty = JSON.stringify(values) !== JSON.stringify(saved);

  function discard() {
    if (!window.confirm("Discard your unsaved changes?")) return;
    setValues(saved);
    setStatus(null);
  }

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
      // Anything typed while saving still counts as unsaved
      setSaved(values);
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

      {/* Saving unchanged content is allowed: it republishes the page */}
      <SaveBar dirty={dirty} saving={saving} disabled={uploading} label="Save and publish" status={status} onDiscard={discard}>
        <a href={view} target="_blank" rel="noreferrer" className="link">See the page</a>
      </SaveBar>
    </form>
  );
}
