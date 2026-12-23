import { studio } from "@/lib/studio";

export default function StudioMap() {
  return (
    <iframe
      title={`Map of ${studio.mapQuery}`}
      src={`https://www.google.com/maps?q=${encodeURIComponent(studio.mapQuery)}&output=embed`}
      loading="lazy"
      className="h-80 w-full rounded-xl border-0 md:h-full md:min-h-96"
    />
  );
}
