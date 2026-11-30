"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Footer link that marks itself as the current page (aria-current + colour), site-wide. */
export function FooterLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  const pathname = usePathname();
  const current = pathname === href;
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`${className} ${current ? "font-semibold text-brand" : ""}`}
    >
      {children}
    </Link>
  );
}
