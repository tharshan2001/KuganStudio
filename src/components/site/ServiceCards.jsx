import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content/store";
import { slugify } from "@/lib/slug";

export default async function ServiceCards() {
  const { items } = await getContent("shoots");

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ name, image, text }, i) => (
        <Link key={i} href={`/shoots/${slugify(name)}`} className="card photo-zoom block overflow-hidden p-0 transition-transform hover:-translate-y-0.5">
          <div className="relative h-52 overflow-hidden">
            <Image src={image.src} alt="" fill style={{ objectPosition: `${image.x}% ${image.y}%` }} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-5">
            <h3 className="title-card">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            <p className="mt-3 text-sm font-medium text-brand">See details →</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
