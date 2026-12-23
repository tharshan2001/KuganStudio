import PageIntro from "@/components/PageIntro";

export default function LegalPage({ title, lead, sections }) {
  return (
    <>
      <PageIntro title={title} lead={lead} />
      <div className="container-page max-w-3xl space-y-8 section-compact">
        {sections.map(([heading, text]) => (
          <section key={heading}>
            <h2 className="title-card">{heading}</h2>
            <p className="mt-2 leading-relaxed text-gray-700">{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
