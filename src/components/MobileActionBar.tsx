import Link from "next/link";
import { telHref, whatsappHref } from "@/config/site";
import { Icon } from "./Icon";

/** Sticky bottom bar on mobile. Call / WhatsApp fall back to /contact/ until real numbers are set. */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 font-heading text-[13px] font-bold";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-brand/10 bg-white pb-[env(safe-area-inset-bottom)] shadow-soft md:hidden"
    >
      <div className="flex">
        <Link href="/contact/" className={`${item} bg-brand-gradient text-white`}>
          <Icon name="clipboard" width={20} height={20} />
          Get a Quote
        </Link>
        {telHref ? (
          <a href={telHref} className={`${item} text-ink`}>
            <Icon name="call" width={22} height={22} gradient />
            Call
          </a>
        ) : (
          <Link href="/contact/" className={`${item} text-ink`}>
            <Icon name="call" width={22} height={22} gradient />
            Call
          </Link>
        )}
        {whatsappHref ? (
          <a href={whatsappHref} className={`${item} text-ink`} rel="noopener">
            <Icon name="whatsapp" width={22} height={22} gradient />
            WhatsApp
          </a>
        ) : (
          <Link href="/contact/" className={`${item} text-ink`}>
            <Icon name="whatsapp" width={22} height={22} gradient />
            WhatsApp
          </Link>
        )}
      </div>
    </nav>
  );
}
