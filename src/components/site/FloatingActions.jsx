import { ChatBubbleOvalLeftEllipsisIcon } from "@heroicons/react/24/solid";
import { studio, whatsappHref } from "@/lib/studio";

export default function FloatingActions() {
  if (!studio.whatsapp) return null;

  return (
    <a
      href={whatsappHref("Hello, I would like to ask about your studio.")}
      aria-label="Message us on WhatsApp"
      className="fixed bottom-4 right-4 z-90 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-lg hover:bg-green-700"
    >
      <ChatBubbleOvalLeftEllipsisIcon className="h-7 w-7" />
    </a>
  );
}
