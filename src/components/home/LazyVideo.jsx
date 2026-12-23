"use client";

import { useEffect, useRef, useState } from "react";

// Downloads the video only when it is about to scroll into view
export default function LazyVideo({ src, position }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "300px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={visible ? src : undefined}
      autoPlay
      loop
      muted
      playsInline
      preload="none"
      className="h-full w-full object-cover"
      style={{ objectPosition: position }}
    />
  );
}
