"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ChevronRightIcon, PhoneIcon, ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/outline";
import { useBusiness } from "@/components/BusinessProvider";
import { whatsappHref } from "@/lib/studio";

// The whole screen under the bar: the pages, then booking and contact within thumb's reach
export default function MobileMenu({ items, bookLabel, tel, pathname, onClose }) {
  const { whatsapp } = useBusiness();

  useEffect(() => {
    // Keep scrolling and the keyboard inside the menu while it is open
    const behind = [...document.querySelectorAll("main, footer")];
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    behind.forEach((element) => (element.inert = true));
    const escape = (event) => event.key === "Escape" && onClose();
    const wide = window.matchMedia("(min-width: 1024px)");
    window.addEventListener("keydown", escape);
    wide.addEventListener("change", onClose);
    return () => {
      document.body.style.overflow = overflow;
      behind.forEach((element) => (element.inert = false));
      window.removeEventListener("keydown", escape);
      wide.removeEventListener("change", onClose);
    };
  }, [onClose]);

  const current = (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <div id="mobile-menu" className="absolute inset-x-0 top-full flex h-[calc(100dvh-5rem)] flex-col bg-white lg:hidden">
      <nav aria-label="Menu" className="flex-1 overflow-y-auto overscroll-contain px-4 py-2">
        <ul className="divide-y divide-gray-200">
          {items.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={current(item.href) ? "page" : undefined}
                className={`flex min-h-14 items-center justify-between font-display text-xl font-semibold ${current(item.href) ? "text-accent" : "text-brand"}`}
              >
                {item.label}
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-gray-400" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-3 border-t border-gray-200 bg-gray-100 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <Link href="/book" onClick={onClose} className="btn-primary min-h-12 w-full text-base">{bookLabel}</Link>
        {(tel || whatsapp) && (
          <div className="flex gap-3">
            {tel && (
              <a href={tel} className="btn-secondary min-h-12 flex-1 gap-2"><PhoneIcon className="h-5 w-5" />Call</a>
            )}
            {whatsapp && (
              <a href={whatsappHref("Hello, I would like to ask about your studio.", whatsapp)} className="btn-secondary min-h-12 flex-1 gap-2">
                <ChatBubbleOvalLeftEllipsisIcon className="h-5 w-5" />WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
