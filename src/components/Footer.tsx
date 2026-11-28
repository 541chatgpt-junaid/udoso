import Link from "next/link";
import { mailHref, siteConfig, telHref, whatsappHref } from "@/config/site";
import { services } from "@/content/services";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink text-[#ddd3ee]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" aria-label="udoso home" className="inline-block">
            <Logo light className="h-8 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed">
            udoso — Digital marketing agency for businesses across the UK.
          </p>
        </div>

        <nav aria-label="Footer services">
          <h2 className="text-base font-bold text-white">Services</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={s.path} className="hover:text-white hover:underline underline-offset-4">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer company">
          <h2 className="text-base font-bold text-white">Company</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {[
              { href: "/about/", label: "About" },
              { href: "/work/", label: "Work" },
              { href: "/contact/", label: "Contact" },
              { href: "/privacy-policy/", label: "Privacy Policy" },
              { href: "/terms/", label: "Terms" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-base font-bold text-white">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-[15px]">
            {siteConfig.phone && (
              <li>
                <a href={telHref} className="hover:text-white hover:underline underline-offset-4">
                  {siteConfig.phone}
                </a>
              </li>
            )}
            {siteConfig.email && (
              <li>
                <a href={mailHref} className="hover:text-white hover:underline underline-offset-4">
                  {siteConfig.email}
                </a>
              </li>
            )}
            {siteConfig.whatsapp && (
              <li>
                <a href={whatsappHref} className="hover:text-white hover:underline underline-offset-4" rel="noopener">
                  WhatsApp
                </a>
              </li>
            )}
            <li>
              <Link href="/contact/" className="hover:text-white hover:underline underline-offset-4">
                Send us a message
              </Link>
            </li>
            <li>{siteConfig.address || "Serving businesses across the UK"}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm sm:px-6 lg:px-8">
          © {year} udoso. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
