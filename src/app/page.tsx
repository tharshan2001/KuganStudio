"use client";

import React from "react";
import Link from "next/link";
import Carousel from "../components/home/Carousel";
import Card1 from "../components/home/Card1";
import Card2 from "../components/home/Card2";
import ReachOut from "../components/home/ReachOut";
import InStudio from "../components/site/InStudio";
import ServiceCards from "../components/site/ServiceCards";
import Reviews from "../components/site/Reviews";
import BookingBand from "../components/site/BookingBand";

import img1 from "../assets/caro1.jpeg";
import img2 from "../assets/caro2.jpeg";
import img3 from "../assets/caro4.jpeg";
import img4 from "../assets/caro3.jpeg";

const Page = () => {
  const slides = [
    {
      src: img1.src,
      alt: "A family sharing a ceremony in front of banana leaves",
      text: "Trusted by Many,\nLoved by All",
      subText: "Moments that last forever",
    },
    {
      src: img2.src,
      alt: "A bride in a red and gold sari with flowers in her hair",
      text: "Grand Celebration\nIntimate Vows",
      subText: "Every memory beautifully captured",
    },
    {
      src: img3.src,
      alt: "A couple facing each other in front of a wall of flowers",
      text: "Joy in Every\nCaptured Frame",
      subText: "Celebrate life through our lens",
    },
    {
      src: img4.src,
      alt: "A mother lifting her laughing child in a garden",
      text: "Cherish the\nUnforgettable\nMoments",
      side: "right",
      subText: "Photography that tells your story",
    },
  ];

  return (
    <>
      <Carousel slides={slides} autoPlay autoPlayInterval={6000} />
      <Card1 />
      <Card2 />
      <section className="container-page section">
        <h2 className="title-section mb-10">Our services</h2>
        <InStudio />
        <div className="mt-8 text-center">
          <Link href="/services" className="btn-primary min-h-11 px-6">View all services</Link>
        </div>
      </section>
      <section className="container-page section">
        <h2 className="title-section mb-10">Photo shoots</h2>
        <ServiceCards />
      </section>
      <Reviews />
      <BookingBand />
      <ReachOut />
    </>
  );
};

export default Page;
