"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import FloatingActions from "./site/FloatingActions";
import IntroManager from "./intro/IntroManager";

// Admin and login screens have their own layout: no website header or intro.
export default function SiteShell({ children }) {
  const pathname = usePathname();
  const standalone =
    pathname === "/login" || pathname === "/admin" || pathname.startsWith("/admin/");

  if (standalone) return <main>{children}</main>;

  return (
    <IntroManager>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-medium focus:text-brand focus:shadow-lg">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
      <FloatingActions />
    </IntroManager>
  );
}
