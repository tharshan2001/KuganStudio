import PageIntro from "@/components/PageIntro";
import BookingBand from "@/components/site/BookingBand";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";
import JsonLd from "@/components/seo/JsonLd";

export const generateMetadata = () => pageMetadata("faq");

export default async function FaqPage() {
  const { title, lead, groups } = await getContent("faq");

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: groups.flatMap(({ items }) => items).map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      }} />
      <PageIntro title={title} lead={lead} />
      <div className="container-page max-w-3xl space-y-10 section-compact">
        {groups.map(({ group, items }, i) => (
          <section key={i}>
            <h2 className="title-section mb-4">{group}</h2>
            <div className="space-y-3">
              {items.map(({ question, answer }, j) => (
                <details key={j} className="card">
                  <summary className="cursor-pointer font-medium text-brand">{question}</summary>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <BookingBand />
    </>
  );
}
