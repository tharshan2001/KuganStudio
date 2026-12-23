import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import BookingBand from "@/components/site/BookingBand";
import ServiceCards from "@/components/site/ServiceCards";

export const metadata = { title: "Photo Shoots" };

export default function ShootsPage() {
  return (
    <>
      <PageIntro title="Photo shoots" lead="Weddings, ceremonies, birthdays, babies, events and your own ideas." />
      <section className="container-page section-compact">
        <h2 className="sr-only">Choose a shoot</h2>
        <ServiceCards />
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/packages" className="link">See packages and prices</Link>
          <Link href="/gallery" className="link">See our work</Link>
        </p>
      </section>
      <BookingBand />
    </>
  );
}
