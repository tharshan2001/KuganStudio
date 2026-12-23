import FrameGrid from "@/components/frames/FrameGrid";
import ProductHero from "@/components/product/ProductHero";

export const metadata = {
  title: "Photo Frames",
  description: "Classic, coloured, designer and premium wall photo frames from Kugan Studio.",
};
// Frames come from the database, so render on each request
export const dynamic = "force-dynamic";

export default function StorePage() {
  return (
    <>
      <ProductHero />
      <FrameGrid />
    </>
  );
}
