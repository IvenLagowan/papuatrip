import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-6 right-6 z-50 bg-whatsapp text-white pl-4 pr-5 py-3 rounded-full shadow-elegant hover:scale-105 transition-transform flex items-center gap-2 group font-medium"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2.5} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-sm">
        Tanya Admin
      </span>
    </a>
  );
}
