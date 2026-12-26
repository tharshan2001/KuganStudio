"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Bars3Icon, PhoneIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useBusiness, useSite } from "@/components/BusinessProvider";
import MobileMenu from "@/components/site/MobileMenu";

export default function Header() {
  // The page the menu was opened on: moving to another page closes it
  const [openedOn, setOpenedOn] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { name, phone } = useBusiness();
  const { brand, menus } = useSite();
  const navItems = menus.header.filter((item) => !item.hidden);
  const tel = phone && `tel:${phone.replace(/[^+\d]/g, "")}`;

  const pathname = usePathname();
  if (openedOn && openedOn !== pathname) setOpenedOn(null);
  const mobileOpen = openedOn === pathname;
  const close = useCallback(() => setOpenedOn(null), []);
  // See-through only while the home photo is behind it; navy everywhere else
  const clear = pathname === "/" && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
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
            src={brand.logo.src}
            alt={name}
            width={880}
            height={444}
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

        {tel && (
          <a href={tel} aria-label={`Call ${phone}`} title={phone} className="ml-4 hidden h-11 w-11 items-center justify-center text-white lg:flex">
            <PhoneIcon className="h-5 w-5" />
          </a>
        )}

        <Link href="/book" className="btn-primary ml-2 hidden lg:inline-flex">
          {menus.bookLabel}
        </Link>

        {/* Menu button, on phones */}
        <button
          type="button"
          onClick={() => setOpenedOn(mobileOpen ? null : pathname)}
          className="-mr-2 ml-auto flex h-11 w-11 items-center justify-center rounded-md text-white lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
        </button>

        {mobileOpen && <MobileMenu items={navItems} bookLabel={menus.bookLabel} tel={tel} pathname={pathname} onClose={close} />}
      </nav>
    </header>
  );
}
