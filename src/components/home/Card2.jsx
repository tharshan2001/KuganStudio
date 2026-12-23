"use client";

import React from "react";
import MediaCard from "./MediaCard";
import c1 from "../../assets/c1.jpg";
import c2 from "../../assets/c2.jpg";

const Card2 = () => {
  const mediaItems = [
    {
      src: c1.src,
      type: "image",
      alt: "Silhouette of a couple facing each other by a window",
    },
    {
      src: "/videos/vd1.mp4",
      type: "video",
      position: "50% 35%",
    },
    {
      src: "/videos/vd2.mp4",
      type: "video",
      position: "50% 22%", // wide tile: keep the heads
    },
    {
      src: c2.src,
      type: "image",
      alt: "A couple walking hand in hand along a corridor",
    },
  ];

  return (
    <MediaCard
      heading="Films and stills"
      images={mediaItems}
    />
  );
};

export default Card2;
