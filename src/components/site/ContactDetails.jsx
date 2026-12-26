"use client";

import { whatsappHref } from "@/lib/studio";
import { useBusiness } from "@/components/BusinessProvider";
import SocialLinks from "./SocialLinks";

export default function ContactDetails() {
  const studio = useBusiness();
  const rows = [
    ["Phone", studio.phone, `tel:${studio.phone.replace(/[^+\d]/g, "")}`],
    ["Email", studio.email, `mailto:${studio.email}`],
    ["Address", studio.address],
    ["Opening hours", studio.hours],
  ].filter(([, value]) => value);

  return (
    <div>
      <dl className="space-y-4">
        {rows.map(([label, value, href]) => (
          <div key={label}>
            <dt className="text-sm text-gray-500">{label}</dt>
            <dd className="font-medium text-brand">{href ? <a href={href} className="link">{value}</a> : value}</dd>
          </div>
        ))}
      </dl>
      {studio.mapQuery && (
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(studio.mapQuery)}`} target="_blank" rel="noopener noreferrer"
          className="link mt-2 inline-flex min-h-11 items-center">Open in Google Maps →</a>
      )}
      {studio.whatsapp && (
        <a href={whatsappHref("Hello, I have a question.", studio.whatsapp)} className="btn-primary mt-6 min-h-11">WhatsApp us</a>
      )}
      <SocialLinks className="mt-4 text-brand" />
    </div>
  );
}
