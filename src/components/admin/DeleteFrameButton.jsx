"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteFrameButton({ id, name, url = "/api/frames" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleDelete() {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setBusy(true);
    const res = await fetch(url, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) {
      window.alert(`Could not delete "${name}"`);
      setBusy(false);
      return;
    }
    router.refresh();
  }

  return (
    <button type="button" onClick={handleDelete} disabled={busy} className="text-red-600 disabled:text-gray-400">
      {busy ? "Deleting…" : "Delete"}
    </button>
  );
}
