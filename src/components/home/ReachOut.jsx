import ContactDetails from "@/components/site/ContactDetails";
import StudioMap from "@/components/site/StudioMap";

export default function ReachOut({ title }) {
  return (
    <section className="container-page section">
      <h2 className="title-section mb-10">{title}</h2>
      <div className="grid gap-10 md:grid-cols-2">
        <ContactDetails />
        <StudioMap />
      </div>
    </section>
  );
}
