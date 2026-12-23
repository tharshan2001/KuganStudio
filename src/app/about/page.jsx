import React from "react";
import PageIntro from "@/components/PageIntro";
import AboutUsPhotoStudio from "./AboutUsPhotoStudio";
import BookingBand from "@/components/site/BookingBand";
import { studio, team } from "@/lib/studio";

export const metadata = { title: "About Us" };

const page = () => {
  return (
    <>
      <PageIntro
        title="About Our Studio"
        lead="A family photo studio in Chavakachcheri: we photograph your big days, print them and frame them."
      />
      <AboutUsPhotoStudio />
      <section className="container-page pb-16 md:pb-20">
        <h2 className="title-section">Our team</h2>
        <p className="text-lead mt-3">Serving {studio.town} and the Jaffna peninsula{studio.since && ` since ${studio.since}`}.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(({ role, text }) => (
            <div key={role} className="card">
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
