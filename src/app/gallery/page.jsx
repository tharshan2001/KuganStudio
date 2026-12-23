import PageIntro from "@/components/PageIntro";
import BookingBand from "@/components/site/BookingBand";
import GalleryGrid from "./GalleryGrid";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageIntro title="Gallery" lead="A selection of our work, by occasion." />
      <GalleryGrid />
      <BookingBand />
    </>
  );
}
