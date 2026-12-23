import BlogCard from "./BlogCard";

// The column span of each tile, in order
const spans = ["col-span-3", "col-span-1", "col-span-2", "col-span-2"];

export default function Card1({ content }) {
  const images = [content.moment1, content.moment2, content.moment3, content.moment4];

  return (
    <BlogCard
      title={content.momentsTitle}
      subTitle={content.momentsLabels}
      images={images.map((image, i) => ({ ...image, colSpan: spans[i] }))}
    />
  );
}
