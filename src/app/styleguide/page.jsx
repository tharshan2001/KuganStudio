import { notFound } from "next/navigation";
import PageIntro from "@/components/PageIntro";
import PriceTable from "@/components/ui/PriceTable";

// A living reference for DESIGN.md. Only shown while developing (npm run dev).
export const metadata = { title: "Style guide", robots: { index: false, follow: false } };

const colours = [
  ["brand", "bg-brand", "#002748"],
  ["accent", "bg-accent", "#c2401f"],
  ["accent-pressed", "bg-accent-pressed", "#a8341a"],
  ["accent-bright", "bg-accent-bright", "#f05b3a"],
  ["gray-50", "bg-gray-50", "#fbfbf9"],
  ["gray-100", "bg-gray-100", "#f6f6f3"],
  ["gray-200", "bg-gray-200", "#e5e5e0"],
  ["gray-500", "bg-gray-500", "#62625b"],
  ["gray-700", "bg-gray-700", "#33332e"],
  ["gray-900", "bg-gray-900", "#211f1c"],
];

function Block({ title, children }) {
  return (
    <section>
      <h2 className="title-section mb-6">{title}</h2>
      {children}
    </section>
  );
}

export default function StyleGuidePage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <>
      <PageIntro title="Style guide" lead="The colours, type and components every page is built from." />
      <div className="container-page section-compact space-y-14">
        <Block title="Colour">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {colours.map(([name, fill, hex]) => (
              <li key={name} className="card p-3">
                <div className={`h-16 rounded-lg border border-gray-200 ${fill}`} />
                <p className="mt-2 text-sm font-medium">{name}</p>
                <p className="text-sm text-gray-500">{hex}</p>
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Type">
          <div className="space-y-4">
            <p className="title-page">Page title</p>
            <p className="title-section">Section title</p>
            <p className="title-card">Card title</p>
            <p className="eyebrow">Eyebrow</p>
            <p className="text-lead max-w-xl">Lead text introduces a page or section in one or two plain sentences.</p>
            <p className="text-sm text-gray-600">Body small, for card text and details.</p>
          </div>
        </Block>
        <Block title="Actions">
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" className="btn-primary min-h-11">Primary</button>
            <button type="button" className="btn-secondary min-h-11">Secondary</button>
            <button type="button" className="btn-primary min-h-11" disabled>Disabled</button>
            <a href="#forms" className="link">Text link</a>
            <span className="badge">10% off</span>
          </div>
        </Block>
        <Block title="Forms">
          <div id="forms" className="card max-w-md space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Name
              <input className="field mt-1" placeholder="Your name" />
            </label>
          </div>
        </Block>
        <Block title="Prices">
          <PriceTable rows={[["4 × 6 in", "Rs. 60"], ["A4", "Rs. 350"]]} className="max-w-md" />
        </Block>
      </div>
    </>
  );
}
