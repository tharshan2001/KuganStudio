import Link from "next/link";
import Carousel from "../components/home/Carousel";
import Card1 from "../components/home/Card1";
import Card2 from "../components/home/Card2";
import ReachOut from "../components/home/ReachOut";
import InStudio from "../components/site/InStudio";
import ServiceCards from "../components/site/ServiceCards";
import Reviews from "../components/site/Reviews";
import BookingBand from "../components/site/BookingBand";
import { getContent } from "../lib/content/store";

type Slide = { image: Record<string, unknown>; text: string; subText: string };

// Everything editable here is in Admin > Home page
const Page = async () => {
  const home = await getContent("home");
  const slides = home.slides.map(({ image, text, subText }: Slide) => ({ ...image, text, subText }));

  return (
    <>
      <Carousel slides={slides} autoPlay autoPlayInterval={6000} />
      <Card1 content={home} />
      <Card2 content={home} />
      <section className="container-page section">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4">
          <h2 className="title-section">{home.servicesTitle}</h2>
          <Link href="/services" className="link inline-flex min-h-11 items-center">View all services →</Link>
        </div>
        <InStudio />
      </section>
      <section className="container-page section">
        <h2 className="title-section mb-10">{home.shootsTitle}</h2>
        <ServiceCards />
      </section>
      <Reviews />
      <BookingBand />
      <ReachOut title={home.visitTitle} />
    </>
  );
};

export default Page;
