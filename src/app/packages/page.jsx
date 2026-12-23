import Link from "next/link";
import { CheckIcon } from "@heroicons/react/24/outline";
import PageIntro from "@/components/PageIntro";
import { packages } from "@/lib/studio";

export const metadata = { title: "Packages" };

export default function PackagesPage() {
  return (
    <>
      <PageIntro title="Packages" lead="Starting points. We can change any package to suit your day." />
      <section className="container-page section-compact">
        <h2 className="sr-only">Choose a package</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {packages.map(({ name, price, includes }) => (
            <div key={name} className="card flex flex-col">
              <h3 className="title-card">{name}</h3>
              <p className="mt-2 text-2xl font-bold">{price}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-gray-700">
                {includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckIcon className="h-5 w-5 shrink-0 text-accent" />{item}
                  </li>
                ))}
              </ul>
              <Link href={`/book?package=${name}`} className="btn-primary mt-6 min-h-11">Ask about {name}</Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
