import Link from "next/link";
import { CheckIcon } from "@heroicons/react/24/outline";
import PageIntro from "@/components/PageIntro";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";
import { hasAlbums } from "@/lib/albums";

export const generateMetadata = () => pageMetadata("packages");

export default async function PackagesPage() {
  const { title, lead, items } = await getContent("packages");
  const albums = await hasAlbums();

  return (
    <>
      <PageIntro title={title} lead={lead} />
      <section className="container-page section-compact">
        <h2 className="sr-only">Choose a package</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {items.map(({ name, price, includes }, i) => (
            <div key={i} className="card flex flex-col">
              <h3 className="title-card">{name}</h3>
              <p className="mt-2 text-2xl font-bold">{price}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-gray-700">
                {includes.split("\n").filter((line) => line.trim()).map((item, j) => (
                  <li key={j} className="flex gap-2">
                    <CheckIcon className="h-5 w-5 shrink-0 text-accent" />{item}
                  </li>
                ))}
              </ul>
              <Link href={`/book?package=${encodeURIComponent(name)}`} className="btn-primary mt-6 min-h-11">Ask about {name}</Link>
            </div>
          ))}
        </div>
        {albums && (
          <p className="mt-8 text-center">
            <Link href="/albums" className="link inline-flex min-h-11 items-center">See our album designs →</Link>
          </p>
        )}
      </section>
    </>
  );
}
