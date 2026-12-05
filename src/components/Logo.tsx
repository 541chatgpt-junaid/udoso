import Image from "next/image";

/**
 * Original udoso logo, solid purple #6900AD. Never recoloured or given a gradient.
 *
 * udoso-logo-header.png is the same logo resized to 340 × 88 (2× the 170 × 44 display size).
 * It is served as a static file (unoptimized) so first paint never waits on the image optimizer,
 * `priority` adds a high-priority preload, and the fixed width/height reserve the space.
 * The links that hold it are labelled "udoso home"; the image keeps a short alt for crawlers and image search.
 */
export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/images/udoso-logo-header.png"
      alt="udoso Digital Marketing logo"
      width={170}
      height={44}
      unoptimized
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      className={`block h-[36px] w-[139px] lg:h-[44px] lg:w-[170px] ${className}`}
    />
  );
}
