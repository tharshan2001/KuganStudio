"use client";

import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/solid";
import { whatsappHref } from "@/lib/studio";
import { useBusiness } from "@/components/BusinessProvider";

export default function FloatingActions() {
  const studio = useBusiness();
  if (!studio.whatsapp) return null;

  return (
    <a
      href={whatsappHref("Hello, I would like to ask about your studio.", studio.whatsapp)}
      aria-label="Message us on WhatsApp"
      className="fixed bottom-3 right-3 z-90 flex h-12 w-12 md:bottom-4 md:right-4 md:h-14 md:w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
    >
      <ChatBubbleOvalLeftEllipsisIcon className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  );
}
