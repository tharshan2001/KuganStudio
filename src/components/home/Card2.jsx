import MediaCard from "./MediaCard";

export default function Card2({ content }) {
  return (
    <MediaCard
      heading={content.filmsTitle}
      images={[
        { ...content.film1, type: "image" },
        { ...content.film2, type: "video" },
        { ...content.film3, type: "video" },
        { ...content.film4, type: "image" },
      ]}
    />
  );
}
