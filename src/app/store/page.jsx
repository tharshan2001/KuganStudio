import FrameGrid from "@/components/frames/FrameGrid";
import ProductHero from "@/components/product/ProductHero";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("store");
// Frames come from the database, so render on each request
export const dynamic = "force-dynamic";

export default async function StorePage({ searchParams }) {
  return (
    <>
      <ProductHero />
      <FrameGrid searchParams={await searchParams} />
    </>
  );
}
