"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteFileButton({ id, name, earlier }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    const warning = earlier ? " An earlier version of a page uses it, and could not be restored afterwards." : "";
    if (!window.confirm(`Delete ${name} for good?${warning}`)) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/images/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error((await res.json()).message);
      router.refresh();
    } catch (err) {
      setError(err.message || "Could not delete");
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={remove} disabled={busy} className="self-start font-medium text-red-600 disabled:opacity-30">Delete</button>
      {error && <p role="alert" className="text-red-600">{error}</p>}
    </>
  );
}
