import Link from "next/link";
import ServiceImage from "./ServiceImage";
import { getContent } from "@/lib/content/store";

const items = [
  ["shoots", "/shoots"],
  ["passport", "/passport-photos"],
  ["prints", "/printing"],
  ["cups", "/printing#cups"],
  ["frames", "/store"],
  ["albums", "/albums"],
];

export default async function InStudio() {
  const services = await getContent("services");

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-6">
      {items.map(([key, href]) => (
        <Link key={key} href={href} className="card photo-zoom block overflow-hidden p-0 transition-transform hover:-translate-y-0.5">
          <div className="overflow-hidden">
            <ServiceImage photo={services[`${key}Photo`]} className="" sizes="(min-width: 1280px) 17vw, (min-width: 1024px) 33vw, 50vw" />
          </div>
          <div className="p-3 sm:p-5 xl:p-3">
            <h3 className="title-card text-base sm:text-xl xl:text-base">{services[`${key}Name`]}</h3>
            <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:mt-2 sm:text-sm">{services[`${key}Card`]}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
