import { getContent } from "@/lib/content/store";

export default async function Reviews() {
  const { title, items } = await getContent("reviews");
  const shown = items.filter((review) => review.genuine);
  if (!shown.length) return null;

  return (
    <section className="container-page section">
      <h2 className="title-section mb-10">{title}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {shown.map((review, i) => (
          <figure key={i} className="card">
            <blockquote className="text-gray-700">{review.text}</blockquote>
            <figcaption className="mt-4 text-sm text-gray-500">{[review.name, review.event].filter(Boolean).join(" · ")}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
