"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import logoWhite from "../../public/logoW.png";
import { navItems } from "@/lib/studio";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  // See-through only while the home photo is behind it; navy everywhere else
  const clear = pathname === "/" && !scrolled;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) setMobileOpen(false);
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-100 transition-colors duration-300 ${
        clear ? "bg-transparent" : "bg-brand shadow-md"
      }`}
    >
      <nav className="container-page flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative inline-block">
          <div className="absolute inset-0 rounded-full bg-black/10 blur-xl"></div>
          <Image
            src={logoWhite}
            alt="Kugan Studio"
            className="relative h-16 w-auto"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center justify-end flex-1 space-x-6">
          {navItems.map((item, index) => (
            <li key={index} className="relative group">
              <Link
                href={item.href}
                className="text-sm font-medium uppercase tracking-wide text-white"
              >
                {item.label}
                <div className="h-0.5 mt-1 w-0 group-hover:w-full group-focus-within:w-full transition-all duration-300 bg-accent-bright" />
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/book" className="btn-primary ml-6 hidden lg:inline-flex">
          Book now
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-md ml-auto hover:bg-black/10"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden absolute top-full right-0 w-[300px] py-1 border-t border-gray-100/10 bg-white shadow-lg z-50">
            <ul className="space-y-2">
              {[...navItems, { label: "Book now", href: "/book" }].map((item, index) => (
                <li
                  key={index}
                  className="border-b border-gray-100 last:border-b-0 group"
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-base font-medium uppercase text-brand hover:text-accent transition-colors duration-200 relative"
                  >
                    {item.label}
                    <div className="h-0.5 w-0 group-hover:w-full bg-accent transition-all duration-300 absolute bottom-0 left-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
