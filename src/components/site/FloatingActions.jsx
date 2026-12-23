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
      className="fixed bottom-4 right-4 z-90 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
    >
      <ChatBubbleOvalLeftEllipsisIcon className="h-7 w-7" />
    </a>
  );
}
