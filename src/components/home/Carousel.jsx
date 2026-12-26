"use client";

import React, { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react";
import { WritingText } from "../../components/home/WritingText";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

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
  // Upright photos, found as they load. On a wide screen they are shown whole, beside the words.
  const [tall, setTall] = useState({});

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
              <>
                {/* A soft copy of an upright photo fills the sides of a wide screen */}
                {tall[slide.src] && (
                  <Image src={slide.src} alt="" fill sizes="10vw" className="hidden scale-110 object-cover blur-2xl landscape:block" />
                )}
                <div className={`absolute inset-0 ${tall[slide.src] ? "landscape:left-1/2" : ""}`}>
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
                    className={`object-cover object-[var(--focus)] ${tall[slide.src] ? "landscape:object-contain landscape:object-center" : ""}`}
                    style={{ "--focus": `${slide.x}% ${slide.y}%` }}
                    onLoad={({ target }) => {
                      if (target.naturalHeight > target.naturalWidth) setTall((known) => ({ ...known, [slide.src]: true }));
                    }}
                  />
                </div>
              </>
            )}

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60" />

            {/* Text Container */}
            {isActive && (
              <div className={`absolute inset-0 z-40 flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 pt-52 sm:pt-56 md:pt-56 text-center ${tall[slide.src] ? "landscape:right-1/2 landscape:pt-20" : ""}`}>
                {/* Main Text */}
                <WritingText
                  text={slide.text}
                  className="text-white text-2xl sm:text-3xl md:text-5xl lg:text-6xl tracking-[6px] sm:tracking-[8px] md:tracking-[10px]"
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
                    className="text-white/70 text-sm sm:text-base md:text-lg mt-4 sm:mt-6 md:mt-9 max-w-xs sm:max-w-md md:max-w-xl normal-case"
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

      {/* Scroll cue: says there is more below, and takes you there */}
      <button
        type="button"
        aria-label="Scroll down"
        onClick={() => window.scrollBy({ top: window.innerHeight, behavior: reducedMotion ? "auto" : "smooth" })}
        className="absolute bottom-5 left-1/2 z-50 flex min-h-11 min-w-11 -translate-x-1/2 flex-col items-center justify-center text-white/80 hover:text-white"
      >
        <span className="text-xs uppercase tracking-[3px]">Scroll</span>
        <ChevronDownIcon className="h-5 w-5 motion-safe:animate-bounce" />
      </button>

    </div>
  );
};

export default Carousel;
