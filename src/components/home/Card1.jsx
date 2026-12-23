"use client";

import React from "react";
import BlogCard from "../home/BlogCard";

import img1 from "../../assets/img1.jpeg";
import img2 from "../../assets/img2.jpeg";
import img3 from "../../assets/img3.jpeg";
import img4 from "../../assets/img4.jpeg";

const Card1 = () => {
  return (
    <BlogCard
      title="Capture the Moment"
      labels={["Weddings", "Ceremonies", "Celebrations"]}
      images={[
        { src: img1.src, alt: "A couple with their baby at a castle-themed first birthday party", colSpan: "col-span-4 sm:col-span-3" },
        { src: img3.src, alt: "A couple holding hands in front of a temple tower", colSpan: "col-span-4 sm:col-span-1" },
        { src: img2.src, alt: "Family showering a couple with flowers during their wedding", colSpan: "col-span-4 sm:col-span-2" },
        { src: img4.src, alt: "A couple splashing water while sitting on rocks in a river", colSpan: "col-span-4 sm:col-span-2" },
      ]}
    />
  );
};

export default Card1;
