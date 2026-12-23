import { reviews } from "@/lib/studio";

export default function Reviews() {
  const shown = reviews.filter((review) => review.genuine);
  if (!shown.length) return null;

  return (
    <section className="container-page section">
      <h2 className="title-section mb-10">What customers say</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {shown.map((review) => (
          <figure key={review.event} className="card">
            <blockquote className="text-gray-700">{review.text}</blockquote>
            <figcaption className="mt-4 text-sm text-gray-500">{review.name} · {review.event}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
