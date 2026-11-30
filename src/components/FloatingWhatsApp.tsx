import { phoneDisplay, whatsappHref } from "@/config/site";
import { Icon } from "./Icon";

/** Floating WhatsApp button (all screen sizes). Uses the central config link. */
export function FloatingWhatsApp() {
  if (!whatsappHref) return null;
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp ${phoneDisplay} (opens in a new tab)`}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lift transition-transform hover:scale-105 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16 print:hidden"
    >
      <Icon name="whatsapp" width={30} height={30} strokeWidth={2} />
    </a>
  );
}
