import Link from "next/link";
import { getContent } from "@/lib/content/store";

export default async function BookingBand() {
  const { bandTitle, bandText, bandButton } = await getContent("pages");

  return (
    <section className="bg-brand text-white">
      <div className="container-page flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold md:text-4xl">{bandTitle}</h2>
          <p className="mt-2 text-white/80">{bandText}</p>
        </div>
        <Link href="/book" className="btn-primary min-h-11 px-6">{bandButton}</Link>
      </div>
    </section>
  );
}
