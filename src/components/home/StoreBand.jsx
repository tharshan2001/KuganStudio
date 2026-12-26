import Image from "next/image";
import Link from "next/link";

// A light band like the booking one, so the two do not run together
export default function StoreBand({ title, text, button, image }) {
  return (
    <section className="bg-gray-100">
      <div className="container-page grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-[37/15] overflow-hidden rounded-xl">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: `${image.x}% ${image.y}%` }} />
        </div>
        <div className="flex flex-col items-start">
          <h2 className="title-section">{title}</h2>
          <p className="text-lead mt-3">{text}</p>
          <Link href="/store" className="btn-primary mt-6 min-h-11 px-6">{button}</Link>
        </div>
      </div>
    </section>
  );
}
