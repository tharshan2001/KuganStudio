"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowTopRightOnSquareIcon,
  Bars3Icon,
  PencilSquareIcon,
  PhotoIcon,
  PlusCircleIcon,
  RectangleStackIcon,
  Squares2X2Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import LogoutButton from "./LogoutButton";
import { useSite } from "@/components/BusinessProvider";
import { sections } from "@/lib/content/schema";

const items = [
  { label: "Dashboard", href: "/admin", icon: Squares2X2Icon },
  { label: "Frames", href: "/admin/frames", icon: PhotoIcon },
  { label: "Add frame", href: "/admin/frames/new", icon: PlusCircleIcon },
  ...Object.entries(sections).map(([key, { title }]) => ({ label: title, href: `/admin/content/${key}`, icon: PencilSquareIcon })),
  { label: "Media library", href: "/admin/media", icon: RectangleStackIcon },
];

export default function AdminSidebar({ email }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const logo = useSite().brand.logo.src;

  // Editing a frame still counts as being in "Frames"
  const isActive = (href) =>
    href === "/admin/frames"
      ? pathname.startsWith(href) && pathname !== "/admin/frames/new"
      : pathname === href;

  const linkClass = "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium";

  return (
    <>
      <div className="flex items-center justify-between bg-brand px-4 py-2 text-white lg:hidden">
        <Image src={logo} alt="Kugan Studio" width={880} height={444} className="h-12 w-auto" priority />
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="p-2">
          <Bars3Icon className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-brand text-gray-300 transition-transform lg:visible lg:translate-x-0 ${
          open ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <Image src={logo} alt="Kugan Studio" width={880} height={444} className="h-16 w-auto" priority />
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 lg:hidden">
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {items.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
              className={`${linkClass} ${
                isActive(href) ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-3">
          <a href="/store" target="_blank" rel="noreferrer" className={`${linkClass} hover:bg-white/5 hover:text-white`}>
            <ArrowTopRightOnSquareIcon className="h-5 w-5" />
            Open website
          </a>
          <p className="truncate px-3 text-xs text-gray-400">{email}</p>
          <LogoutButton />
        </div>
      </aside>
    </>
  );
}
