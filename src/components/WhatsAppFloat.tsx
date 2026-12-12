import { waLink } from "@/lib/site";
import { IconWhatsApp } from "./Icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Paintocraft on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-terracotta text-paper shadow-lg ring-2 ring-paper md:hidden"
    >
      <IconWhatsApp className="h-7 w-7" />
    </a>
  );
}
