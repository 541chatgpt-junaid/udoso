"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { phoneDisplay, telHref, whatsappHref } from "@/config/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/work/", label: "Work" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Full-width Christmas top bar: primary gradient, white bold large text (19px+ for AA contrast). */}
      <div className="bg-brand-gradient-text px-4 py-3 text-center font-heading text-[1.1875rem] font-bold leading-snug text-white sm:text-[1.625rem]">
        <Link href="/#offer" className="inline-flex items-center justify-center gap-2.5 hover:underline underline-offset-4">
          <Icon name="sparkle" width={28} height={28} className="shrink-0" />
          Christmas Offer — 20% Off Service Fees
        </Link>
      </div>

      <header className="sticky top-0 z-40 border-b border-brand/10 bg-white shadow-soft">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-22 lg:px-8">
          <Link href="/" className="inline-flex shrink-0 py-2" aria-label="udoso Digital Marketing home">
            <Logo priority />
          </Link>

          <div className="flex items-center gap-4 lg:gap-8">
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center">
                {navItems.map((item, i) => (
                  <li key={item.href} className="flex items-center">
                    {i > 0 && (
                      <span aria-hidden="true" className="px-1 text-ink/40">
                        ·
                      </span>
                    )}
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`rounded-full px-3 py-2 font-heading text-[1.0625rem] font-bold transition-colors hover:text-brand ${
                        isActive(item.href) ? "text-brand" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {telHref && (
              <>
                {/* Full call link on wide screens; compact icon between lg and xl so the nav is not crowded. */}
                <a
                  href={telHref}
                  className="hidden items-center gap-2 whitespace-nowrap rounded-full px-2 py-2 font-heading text-[1.0625rem] font-bold text-ink hover:text-brand xl:inline-flex"
                >
                  <Icon name="call" width={20} height={20} gradient />
                  {`Call ${phoneDisplay}`}
                </a>
                <a
                  href={telHref}
                  aria-label={`Call ${phoneDisplay}`}
                  className="hidden h-11 w-11 items-center justify-center rounded-full border border-brand/15 hover:border-brand lg:inline-flex xl:hidden"
                >
                  <Icon name="call" width={20} height={20} gradient />
                </a>
              </>
            )}
            <Link href="/contact/" className="btn btn-primary btn-sm hidden sm:inline-flex">
              <Icon name="arrow" width={20} height={20} />
              Get a Quote
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand/15 text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!open}
          className="border-t border-brand/10 bg-white px-4 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`block rounded-xl px-3 py-3 font-heading text-lg font-bold hover:bg-mist ${
                    isActive(item.href) ? "text-brand" : "text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {telHref && whatsappHref && (
            <ul className="mt-2 border-t border-brand/10 pt-2">
              <li>
                <a href={telHref} className="flex items-center gap-3 rounded-xl px-3 py-3 font-heading text-lg font-bold text-ink hover:bg-mist">
                  <Icon name="call" width={22} height={22} gradient />
                  {`Call ${phoneDisplay}`}
                </a>
              </li>
              <li>
                <a href={whatsappHref} rel="noopener" className="flex items-center gap-3 rounded-xl px-3 py-3 font-heading text-lg font-bold text-ink hover:bg-mist">
                  <Icon name="whatsapp" width={22} height={22} gradient />
                  {`WhatsApp ${phoneDisplay}`}
                </a>
              </li>
            </ul>
          )}
          <Link href="/contact/" className="btn btn-primary mt-3 w-full">
            <Icon name="arrow" width={20} height={20} />
            Get a Quote
          </Link>
        </nav>
      </header>
    </>
  );
}
