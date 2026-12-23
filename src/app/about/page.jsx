import React from "react";
import PageIntro from "@/components/PageIntro";
import AboutUsPhotoStudio from "./AboutUsPhotoStudio";
import BookingBand from "@/components/site/BookingBand";
import { getContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/metadata";

export const generateMetadata = () => pageMetadata("about");

const page = async () => {
  const studio = await getContent("business");
  const about = await getContent("about");
  const teamLead = about.teamLead || `Serving ${studio.town} and the Jaffna peninsula${studio.since && ` since ${studio.since}`}.`;

  return (
    <>
      <PageIntro
        title={about.title}
        lead={about.lead || `A family photo studio in ${studio.town}: we photograph your big days, print them and frame them.`}
      />
      <AboutUsPhotoStudio content={about} />
      <section className="container-page pb-16 md:pb-20">
        <h2 className="title-section">{about.teamTitle}</h2>
        <p className="text-lead mt-3">{teamLead}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.team.map(({ role, text }, i) => (
            <div key={i} className="card">
              <h3 className="title-card">{role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <BookingBand />
    </>
  );
};

export default page;
