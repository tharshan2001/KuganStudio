// The top of every inner page: same band, same spacing, one h1.
export default function PageIntro({ title, lead, back, compact, children }) {
  return (
    <div className="bg-gray-100 pt-20">
      <div className={`container-page flex flex-col gap-8 md:flex-row md:items-center md:justify-between ${compact ? "py-6 md:py-8" : "py-10 md:py-14"}`}>
        <div className={children ? "md:w-1/2" : "max-w-2xl"}>
          {back}
          <h1 className="title-page">{title}</h1>
          {lead && <p className="text-lead mt-3">{lead}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
