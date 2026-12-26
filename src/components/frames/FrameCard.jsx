import ProductCard from "@/components/store/ProductCard";

export default function FrameCard({ frame }) {
  const { currentPrice, discountPrice } = frame.pricing ?? {};

  return (
    <ProductCard
      href={`/frames/${frame.slug}`}
      image={frame.images?.[0]}
      // A frame must not be cropped, or its edge is lost
      fit="contain"
      name={frame.name}
      price={discountPrice || currentPrice}
      was={discountPrice ? currentPrice : null}
      inStock={frame.availability?.inStock}
      tryOn={Boolean(frame.tryImage)}
    />
  );
}
