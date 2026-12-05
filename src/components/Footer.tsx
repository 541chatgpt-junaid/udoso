import Link from "next/link";
import { mailHref, phoneDisplay, siteConfig, telHref, whatsappHref } from "@/config/site";
import { CookieSettingsButton } from "./CookieSettingsButton";
import { Icon } from "./Icon";
import { FooterLink } from "./FooterLink";
import { Logo } from "./Logo";
import { localPages } from "@/content/localPages";

// inline-block + py-2.5 gives each footer link a comfortable 44px tap target.
const linkCls = "inline-block py-2.5 hover:text-brand hover:underline underline-offset-4";

// Footer service list (all five services, plus the trades niche page). Local pages are listed under "Areas". SEO links point straight to the canonical /services/seo/.
const footerServices = [
  { label: "Web Development", href: "/services/web-development/" },
  { label: "Mobile App Development", href: "/services/mobile-app-development/" },
  { label: "SEO Services", href: "/services/seo/" },
  { label: "Google Ads", href: "/services/google-ads/" },
  { label: "Meta Ads", href: "/services/meta-ads/" },
  { label: "Websites for Trades", href: "/websites-for-trades/" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-brand/10 bg-mist">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div>
          <Link href="/" aria-label="udoso Digital Marketing home" className="inline-block py-2">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed">
            udoso Digital Marketing — an agency for businesses across the UK.
          </p>
          {siteConfig.socialProfiles.length > 0 && (
            <ul aria-label="udoso Digital Marketing on social media" className="mt-4 flex gap-2.5">
              {siteConfig.socialProfiles.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={`udoso Digital Marketing on ${s.label} (opens in a new tab)`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand/15 bg-white text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    <Icon name={s.label.toLowerCase() as "facebook" | "linkedin" | "instagram"} width={20} height={20} />
                  </a>
                </li>
              ))}
            </ul>
          )}
          {/* TechBehemoths verification badge (code supplied by TechBehemoths). */}
          <a
            href="https://techbehemoths.com/company/udoso"
            target="_blank"
            rel="noopener"
            data-techbehemoths-verification=""
            className="mt-5 inline-block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://cdn.techbehemoths.com/public/static/validation/tb-verified-logo.svg"
              alt="TechBehemoths Verification"
              loading="lazy"
              className="h-auto max-w-[180px]"
            />
          </a>
        </div>

        <nav aria-label="Footer services">
          <p className="font-heading text-base font-bold text-ink">Services</p>
          <ul className="mt-2 space-y-0.5 text-[15px]">
            {footerServices.map((s) => (
              <li key={s.href}>
                <FooterLink href={s.href} className={linkCls}>
                  {s.label}
                </FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer areas">
          <p className="font-heading text-base font-bold text-ink">Areas</p>
          <ul className="mt-2 space-y-0.5 text-[15px]">
            {localPages.map((p) => (
              <li key={p.path}>
                <FooterLink href={p.path} className={linkCls}>
                  {p.name}
                </FooterLink>
              </li>
            ))}
            <li>
              <FooterLink href="/seo-agency-dudley/" className={linkCls}>
                SEO Dudley
              </FooterLink>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer company">
          <p className="font-heading text-base font-bold text-ink">Company</p>
          <ul className="mt-2 space-y-0.5 text-[15px]">
            {[
              { href: "/about/", label: "About" },
              { href: "/work/", label: "Work" },
              { href: "/blog/", label: "Blog" },
              { href: "/contact/", label: "Contact" },
              { href: "/privacy-policy/", label: "Privacy Policy" },
              { href: "/terms/", label: "Terms" },
            ].map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href} className={linkCls}>
                  {l.label}
                </FooterLink>
              </li>
            ))}
            <li>
              <CookieSettingsButton className={`${linkCls} text-left`} />
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-heading text-base font-bold text-ink">Contact</p>
          <ul className="mt-2 space-y-0.5 text-[15px]">
            {telHref && whatsappHref && (
              <li className="py-1.5">
                {/* "Call / WhatsApp: +44 7918 756420": Call + number -> tel:, WhatsApp -> wa.me */}
                <a href={telHref} className={linkCls}>
                  Call
                </a>
                {" / "}
                <a href={whatsappHref} className={linkCls} rel="noopener">
                  WhatsApp
                </a>
                {": "}
                <a href={telHref} className={`${linkCls} whitespace-nowrap font-semibold text-ink`}>
                  {phoneDisplay}
                </a>
              </li>
            )}
            {siteConfig.email && (
              <li>
                <a href={mailHref} className={linkCls}>
                  {siteConfig.email}
                </a>
              </li>
            )}
            <li>
              <Link href="/contact/" className={linkCls}>
                Send us a message
              </Link>
            </li>
            {siteConfig.address && <li className="py-1.5">{siteConfig.address}</li>}
            <li className="py-1.5">Serving businesses across the UK</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand/10">
        {/* One string (not "© {year} udoso") so the text is a single node with its spaces intact. */}
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm sm:px-6 lg:px-8">{`© ${year} udoso. All rights reserved.`}</p>
      </div>
    </footer>
  );
}
