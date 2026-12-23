import PageIntro from "@/components/PageIntro";
import BookingBand from "@/components/site/BookingBand";
import { faqs } from "@/lib/studio";

export const metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <PageIntro title="Questions and ordering" lead="How ordering a frame and booking a shoot work." />
      <div className="container-page max-w-3xl space-y-10 section-compact">
        {faqs.map(({ group, items }) => (
          <section key={group}>
            <h2 className="title-section mb-4">{group}</h2>
            <div className="space-y-3">
              {items.map(([question, answer]) => (
                <details key={question} className="card">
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
