import Link from "next/link";
import ServiceImage from "./ServiceImage";

const items = [
  { name: "Passport photos", href: "/passport-photos", image: "passport", text: "The digital studio photo for your passport application." },
  { name: "Photo printing", href: "/printing", image: "prints", text: "Prints from your phone or camera, small to large." },
  { name: "Cup printing", href: "/printing#cups", image: "cups", text: "Your photo or message on a mug." },
  { name: "Photo frames", href: "/store", image: "frames", text: "Ready-made and customised frames." },
];

export default function InStudio() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ name, href, image, text }) => (
        <Link key={name} href={href} className="card photo-zoom block overflow-hidden p-0 transition-transform hover:-translate-y-0.5">
          <div className="overflow-hidden">
            <ServiceImage id={image} className="" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
          </div>
          <div className="p-5">
            <h3 className="title-card">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
