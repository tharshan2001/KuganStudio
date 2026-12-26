"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowTopRightOnSquareIcon,
  BanknotesIcon,
  Bars3Icon,
  CubeIcon, BookOpenIcon,
  BuildingStorefrontIcon,
  CameraIcon,
  ChevronDownIcon,
  DocumentDuplicateIcon,
  FolderIcon,
  GiftIcon,
  HomeIcon,
  ListBulletIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  PrinterIcon,
  QuestionMarkCircleIcon,
  RectangleStackIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
  StarIcon,
  SwatchIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import LogoutButton from "./LogoutButton";
import { useSite } from "@/components/BusinessProvider";
import { sections } from "@/lib/content/schema";

const content = (key, icon) => ({ label: sections[key].title, href: `/admin/content/${key}`, icon });

const dashboard = { label: "Dashboard", href: "/admin", icon: Squares2X2Icon };

// Grouped by what the owner is trying to do, everyday tasks first.
// The groups that are rarely needed start closed.
const groups = [
  {
    title: "Sell",
    open: true,
    items: [
      { label: "Frames", href: "/admin/frames", icon: PhotoIcon },
      { label: "Mugs", href: "/admin/mugs", icon: CubeIcon },
      { label: "Albums", href: "/admin/albums", icon: BookOpenIcon },
      content("prices", BanknotesIcon),
      content("packages", GiftIcon),
    ],
  },
  {
    title: "Pages",
    open: true,
    items: [
      content("home", HomeIcon),
      content("shoots", CameraIcon),
      content("services", PrinterIcon),
      content("gallery", RectangleStackIcon),
      content("about", UserGroupIcon),
      content("pages", DocumentDuplicateIcon),
    ],
  },
  {
    title: "Customer info",
    items: [content("reviews", StarIcon), content("faq", QuestionMarkCircleIcon), content("legal", ShieldCheckIcon)],
  },
  {
    title: "Settings",
    items: [
      content("business", BuildingStorefrontIcon),
      content("brand", SwatchIcon),
      content("menus", ListBulletIcon),
      content("search", MagnifyingGlassIcon),
      { label: "Media library", href: "/admin/media", icon: FolderIcon },
    ],
  },
];

export default function AdminSidebar({ email }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const logo = useSite().brand.logo.src;

  // Adding or editing a frame still counts as being in "Frames"
  const isActive = (href) => (["/admin/frames", "/admin/mugs", "/admin/albums"].includes(href) ? pathname.startsWith(href) : pathname === href);

  const linkClass = "flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm font-medium max-lg:py-2.5";

  const link = ({ label, href, icon: Icon }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setOpen(false)}
      aria-current={isActive(href) ? "page" : undefined}
      className={`${linkClass} ${isActive(href) ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      {label}
    </Link>
  );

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

        <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 pb-3">
          {link(dashboard)}
          {groups.map(({ title, open: startsOpen, items }) => {
            const current = items.some((item) => isActive(item.href));
            return (
              // The key reopens a closed group when you arrive on one of its pages
              <details key={`${title}${current}`} open={startsOpen || current} className="group mt-3">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-gray-300/70 hover:text-white [&::-webkit-details-marker]:hidden">
                  {title}
                  <ChevronDownIcon className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-1 space-y-0.5">{items.map(link)}</div>
              </details>
            );
          })}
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
