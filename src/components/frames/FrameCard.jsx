"use client";

import Link from "next/link";
import Photo from "@/components/Photo";

export default function FrameCard({ frame }) {
  if (!frame) return null;

  const {
    name,
    slug,
    images = [],
    pricing = {},
    availability = {},
  } = frame;

  // Calculate discount percentage
  const discountPercent = 
    pricing.currentPrice && pricing.discountPrice
      ? Math.round(((pricing.currentPrice - pricing.discountPrice) / pricing.currentPrice) * 100)
      : null;

  return (
    <Link
      href={`/frames/${slug}`}
      className="group block w-full bg-white"
    >
      {/* 1. IMAGE SECTION (Overlapping Frames) */}
      <div className="relative aspect-[1.4/1] w-full flex items-center justify-center overflow-hidden">
        {/* Background Frame (Larger) */}
        <div className="relative z-10 w-[55%] h-[70%] transition-transform duration-500 group-hover:scale-105">
          <Photo
            src={images[0]}
            alt={name}
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 28vw, 55vw"
            className="object-cover shadow-sm border-[5px] border-white"
          />
        </div>
        
        {/* Foreground Frame (Smaller - Overlapping bottom right) */}
        <div className="absolute z-20 bottom-4 right-4 w-[45%] h-[55%] transition-transform duration-500 group-hover:translate-x-1">
          <Photo
            src={images[1] || images[0]}
            alt={`${name} perspective`}
            sizes="(min-width: 1024px) 16vw, (min-width: 640px) 22vw, 45vw"
            className="object-cover shadow-lg border-[4px] border-white"
          />
        </div>
      </div>

      {/* 2. TEXT SECTION (Divider and Pricing) */}
      <div className="mt-2 pt-4 border-t border-gray-200">
        <h2 className="title-card mb-1 truncate">
          {name}
        </h2>
        
        <div className="flex items-center gap-1.5 flex-wrap">
          {/* Label */}
          <span className="text-sm text-gray-500">From</span>
          
          {/* Current/Discounted Price */}
          <span className="text-base font-bold text-gray-900">
            Rs. {pricing.discountPrice || pricing.currentPrice}
          </span>
          
          {/* Original Price (Strike-through) */}
          {pricing.discountPrice && (
            <span className="text-sm text-gray-400 line-through">
              {pricing.currentPrice}
            </span>
          )}

          {/* Discount Badge */}
          {discountPercent > 0 && (
            <span className="badge ml-1">
              {discountPercent}%
            </span>
          )}
        </div>
        {availability.inStock === false && (
          <p className="mt-1 text-sm text-red-600">Out of stock</p>
        )}
      </div>
    </Link>
  );
}