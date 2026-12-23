"use client";

import React, { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import { WritingText } from "../../components/home/WritingText";
import { motion } from "framer-motion";
import Image from "next/image";

// Helper to convert a string to camelCase
const toPascalCase = (str) => {
  return str
    .split(" ")
    .map(
      (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const subscribeToMotion = (onChange) => {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const Carousel = ({ slides, autoPlay = true, autoPlayInterval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(-1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Visitors who turn off motion see the first photo only
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false
  );
  const playing = autoPlay && !reducedMotion;

  const timeoutRef = useRef(null);
  const totalSlides = slides.length;

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setPreviousIndex(currentIndex);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [currentIndex, totalSlides, isTransitioning]);

  // Auto play
  useEffect(() => {
    if (!playing || isTransitioning) return;
    timeoutRef.current = setTimeout(nextSlide, autoPlayInterval);
    return () => clearTimeout(timeoutRef.current);
  }, [currentIndex, playing, autoPlayInterval, nextSlide, isTransitioning]);

  // End transition
  useEffect(() => {
    if (!isTransitioning) return;
    const timer = setTimeout(() => setIsTransitioning(false), 700);
    return () => clearTimeout(timer);
  }, [isTransitioning]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <h1 className="sr-only">Kugan Studio: photography and photo frames in Chavakachcheri</h1>
      {slides.map((slide, index) => {
        const isActive = index === currentIndex;
        const wasActive = index === previousIndex;

        let opacity = 0;
        let zIndex = 0;
        let scale = 1;

        if (isActive) {
          opacity = 1;
          zIndex = 30;
          scale = 1.05;
        } else if (wasActive) {
          opacity = 0;
          zIndex = 20;
          scale = 0.95;
        }

        return (
          <div
            key={index}
            aria-hidden={!isActive}
            className="absolute inset-0 w-full h-full transition-all duration-700"
            style={{ opacity, zIndex, transform: `scale(${scale})` }}
          >
            {/* Image */}
            {/* Only load the slides on screen or next in line */}
            {(isActive || wasActive || index === (currentIndex + 1) % totalSlides) && (
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
                className="object-cover"
              />
            )}

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60" />

            {/* Text Container */}
            {isActive && (
              <div
                className={`absolute inset-0 z-40 flex flex-col items-center justify-end px-4 sm:px-6 md:px-10 pb-32 text-center ${
                  // Words sit under the faces, or beside them where the photo calls for it
                  slide.side === "right" ? "md:items-end md:justify-center md:pb-0 md:pr-12" : ""
                }`}
              >
                {/* Main Text */}
                <WritingText
                  text={slide.text}
                  className={`text-white text-2xl sm:text-3xl tracking-[4px] sm:tracking-[6px] ${
                    slide.side === "right" ? "" : "md:text-4xl lg:text-5xl md:tracking-[8px]"
                  }`}
                  spacing={14}
                  transition={{
                    duration: 1.8,
                    delay: 0.6,
                    type: "spring",
                    bounce: 0,
                  }}
                />

                {/* Subtext */}
                {slide.subText && (
                  <motion.span
                    className="text-white/70 text-sm sm:text-base md:text-lg mt-4 max-w-xs sm:max-w-md md:max-w-xl normal-case"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      type: "spring",
                      duration: 0.8,
                      bounce: 0.01,
                      delay: 0.4,
                    }}
                  >
                    {toPascalCase(slide.subText)}
                  </motion.span>
                )}
              </div>
            )}
          </div>
        );
      })}

      <div className="absolute inset-x-0 bottom-12 z-50 flex justify-center">
        <Link href="/store" className="btn-secondary min-h-11 px-6">View frames</Link>
      </div>

    </div>
  );
};

export default Carousel;
