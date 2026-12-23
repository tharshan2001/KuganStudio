"use client";

import { createContext, useContext } from "react";

const Business = createContext(null);

// Hands the saved business details to client components
export const useBusiness = () => useContext(Business);

export default function BusinessProvider({ value, children }) {
  return <Business.Provider value={value}>{children}</Business.Provider>;
}

// Logo, intro and menus
const Site = createContext(null);
export const useSite = () => useContext(Site);

export function SiteProvider({ value, children }) {
  return <Site.Provider value={value}>{children}</Site.Provider>;
}
