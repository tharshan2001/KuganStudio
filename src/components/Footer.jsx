"use client";

import Image from "next/image";
import Link from "next/link";
import logoWhite from "../../public/logoW.png";
import { footerItems, navItems, studio } from "@/lib/studio";
import SocialLinks from "./site/SocialLinks";

export default function Footer() {
  const details = [studio.address, studio.hours, studio.phone, studio.email].filter(Boolean);

  return (
    <footer className="bg-brand text-white">
      <div className="container-page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <Image src={logoWhite} alt={studio.name} className="h-16 w-auto self-start" />
        <nav aria-label="Footer">
          <ul className="flex max-w-xl flex-wrap gap-x-8 text-sm font-medium uppercase tracking-wide">
            {[...navItems, ...footerItems].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center underline-offset-8 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page pb-20 pt-4 text-sm text-white/70">
          <SocialLinks />
          <p>© {new Date().getFullYear()} {studio.name}, {studio.town}</p>
          {details.length > 0 && <p className="mt-1">{details.join(" · ")}</p>}
        </div>
      </div>
    </footer>
  );
}
