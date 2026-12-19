import { MessageCircle } from "lucide-react";

import { whatsappLink } from "./contact";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hi Kaizen Labs! I’d like to discuss a project.")}
      target="_blank" rel="noopener noreferrer"
      aria-label="Chat with Kaizen Labs on WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 flex items-center gap-2 rounded-full border border-white/60 bg-[#087a52] p-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#065c3e] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle size={23} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
