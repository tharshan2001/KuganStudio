"use client";

import { useBusiness } from "@/components/BusinessProvider";

export default function StudioMap() {
  const studio = useBusiness();

  return (
    <iframe
      title={`Map of ${studio.mapQuery}`}
      src={`https://www.google.com/maps?q=${encodeURIComponent(studio.mapQuery)}&output=embed`}
      loading="lazy"
      className="h-80 w-full rounded-xl border-0 md:h-full md:min-h-96"
    />
  );
}
