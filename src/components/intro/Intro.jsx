"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import LightRays from "./LightRays";
import { useSite } from "@/components/BusinessProvider";

export default function Intro({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const { logo, introLine } = useSite().brand;

  // The intro now covers the page, so drop the placeholder cover (see layout.tsx)
  useEffect(() => {
    document.documentElement.classList.remove("intro-pending");
  }, []);

  // Intro animation sequence
  useEffect(() => {
    const sequence = [
      { action: () => setShowSubtitle(true), delay: 1500 },
      { action: () => setShowLogo(true), delay: 2000 },
      {
        action: () => {
          setFadeOut(true);

          // Keep logo/text visible while fading, then finish
          setTimeout(() => {
            onFinish(); // call finish after fade completes
          }, 1200); // fade duration
        },
        delay: 5000,
      },
    ];

    const timers = sequence.map(({ action, delay }) =>
      setTimeout(action, delay)
    );

    return () => timers.forEach((t) => clearTimeout(t));
  }, [onFinish]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        pointerEvents: "none",
      }}
    >
      {/* Black overlay for fade */}
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 1 }}
        animate={{ opacity: fadeOut ? 0 : 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0, 40, 60, 0.3) 0%, rgba(0, 0, 0, 0) 70%)",
        }}
      />

      {/* Light rays */}
      <LightRays
        raysOrigin="top-center"
        raysColor="rgba(255, 255, 255, 0.8)"
        raysSpeed={fadeOut ? 0.5 : 2}
        lightSpread={fadeOut ? 0.3 : 1}
        rayLength={fadeOut ? 0.7 : 1.5}
        followMouse
        mouseInfluence={0.15}
        noiseAmount={0.2}
        className="absolute inset-0 transition-all duration-1000"
      />

      <button
        type="button"
        onClick={onFinish}
        className="pointer-events-auto absolute bottom-8 right-8 z-40 rounded-full border border-white/40 px-5 py-2 text-sm text-white hover:bg-white/10"
      >
        Skip intro
      </button>

      {/* Content */}
      <div className="absolute inset-0 pointer-events-none z-30">
        {/* Subtitle */}
        <AnimatePresence>
          {showSubtitle && introLine && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: fadeOut ? 0 : 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-cyan-200/80 text-lg md:text-xl font-light tracking-widest"
            >
              {introLine}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Logo */}
        <AnimatePresence>
          {showLogo && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: fadeOut ? 0 : 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.5,
                ease: "easeOut",
              }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                <Image
                  src={logo.src}
                  alt="Logo"
                  fill
                  style={{ objectFit: "contain" }}
                  priority
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
