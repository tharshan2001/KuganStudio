import Link from "next/link";
import ServiceImage from "./ServiceImage";
import { getContent } from "@/lib/content/store";

const items = [
  ["passport", "/passport-photos"],
  ["prints", "/printing"],
  ["cups", "/printing#cups"],
  ["frames", "/store"],
  ["albums", "/albums"],
];

export default async function InStudio() {
  const services = await getContent("services");

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {items.map(([key, href]) => (
        <Link key={key} href={href} className="card photo-zoom block overflow-hidden p-0 transition-transform hover:-translate-y-0.5">
          <div className="overflow-hidden">
            <ServiceImage photo={services[`${key}Photo`]} className="" sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          </div>
          <div className="p-5">
            <h3 className="title-card">{services[`${key}Name`]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{services[`${key}Card`]}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
