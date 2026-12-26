"use client";

import { useState } from "react";
import { whatsappHref } from "@/lib/studio";
import { useBusiness } from "@/components/BusinessProvider";

// Writes the visitor's answers into a WhatsApp message: no email or server needed.
// Without a WhatsApp number the message is shown for the visitor to bring in.
export default function EnquiryForm({ booking = false, shoots = [], defaultService = "", note = "" }) {
  const studio = useBusiness();
  const [preview, setPreview] = useState("");

  function send(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      booking ? "Booking enquiry" : "Enquiry",
      ...[["Name", "name"], ["Phone", "phone"], ["Event", "service"], ["Date", "date"], ["Place", "place"], ["Message", "message"]]
        .filter(([, key]) => data.get(key))
        .map(([label, key]) => `${label}: ${data.get(key)}`),
    ];
    const message = lines.join("\n");
    if (!studio.whatsapp) setPreview(message);
    else window.open(whatsappHref(message, studio.whatsapp), "_blank", "noopener");
  }

  const label = "block text-sm font-medium text-gray-700";

  return (
    <form onSubmit={send} className="card space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>Name<input name="name" required autoComplete="name" className="field mt-1" /></label>
        <label className={label}>Phone<input name="phone" type="tel" required autoComplete="tel" className="field mt-1" /></label>
        {booking && (
          <>
            <label className={label}>
              Type of event
              <select name="service" required defaultValue={defaultService} className="field mt-1">
                <option value="" disabled>Choose one</option>
                {shoots.map((name, i) => <option key={i}>{name}</option>)}
              </select>
            </label>
            <label className={label}>Date<input name="date" type="date" className="field mt-1" /></label>
            <label className={`${label} sm:col-span-2`}>Place<input name="place" className="field mt-1" /></label>
          </>
        )}
      </div>
      <label className={label}>Message<textarea name="message" rows={4} defaultValue={note} className="field mt-1" /></label>
      <button type="submit" className="btn-primary min-h-11">{studio.whatsapp ? "Send on WhatsApp" : "Prepare my message"}</button>
      {preview && (
        <div role="status" className="rounded-lg bg-yellow-50 p-3 text-sm text-gray-800">
          <p className="font-semibold">Nothing has been sent yet. Copy this message and show it to us at the studio:</p>
          <p className="mt-2 whitespace-pre-line">{preview}</p>
        </div>
      )}
    </form>
  );
}
