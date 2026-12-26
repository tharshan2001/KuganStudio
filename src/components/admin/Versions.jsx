"use client";

import { useState } from "react";

const when = (time) =>
  new Date(time).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "medium", timeZone: "Asia/Colombo" });

// Earlier saves of this page's content, and the site as delivered
export default function Versions({ section, times }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function restore(version) {
    if (!window.confirm("Put this version on the website? What is there now is kept in this list.")) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/content/${section}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version }),
      });
      if (!res.ok) throw new Error((await res.json()).message);
      // Reload so the form shows the restored values
      window.location.reload();
    } catch (err) {
      setError(err.message || "Could not restore");
      setBusy(false);
    }
  }

  return (
    <details className="card mt-6 max-w-3xl">
      <summary className="cursor-pointer text-sm font-semibold text-brand">Earlier versions</summary>
      <ul className="mt-3 divide-y text-sm">
        {[...times.map((time) => [time, `Saved ${when(time)}`]), ["original", "The original website"]].map(([version, label]) => (
          <li key={version} className="flex items-center justify-between gap-4 py-2">
            <span>{label}</span>
            <button type="button" disabled={busy} onClick={() => restore(version)} className="link disabled:opacity-30">Restore</button>
          </li>
        ))}
      </ul>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
    </details>
  );
}
