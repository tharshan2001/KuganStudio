import PageIntro from "@/components/PageIntro";
import BookingBand from "@/components/site/BookingBand";
import GalleryGrid from "./GalleryGrid";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("gallery");

export default async function GalleryPage({ searchParams }) {
  const { title, lead, items } = await getContent("gallery");

  return (
    <>
      <PageIntro title={title} lead={lead} />
      <GalleryGrid items={items} searchParams={await searchParams} />
      <BookingBand />
    </>
  );
}
