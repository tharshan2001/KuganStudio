import ProductCard from "@/components/store/ProductCard";

export default function MugCard({ mug }) {
  return <ProductCard href={`/mugs/${mug.slug}`} image={mug.image} name={mug.name} price={mug.price} inStock={mug.inStock} tryOn />;
}
