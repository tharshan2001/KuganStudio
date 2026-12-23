"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Intro from "./Intro";
import { useSite } from "@/components/BusinessProvider";

const KEY = "seenIntro";
const DAY = 24 * 60 * 60 * 1000;
const subscribe = () => () => {};

// Show the intro at most once a day, and not to people who prefer reduced motion
function introIsDue() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const lastSeen = localStorage.getItem(KEY);
  return !lastSeen || Date.now() - Number(lastSeen) > DAY;
}

export default function IntroManager({ children }) {
  // Always false on the server, so the page itself renders there
  const due = useSyncExternalStore(subscribe, introIsDue, () => false);
  const [done, setDone] = useState(false);
  const { intro } = useSite().brand;

  const finish = useCallback(() => {
    localStorage.setItem(KEY, Date.now().toString());
    setDone(true);
  }, []);

  return (
    <>
      {intro && due && !done && <Intro onFinish={finish} />}
      {children}
    </>
  );
}
