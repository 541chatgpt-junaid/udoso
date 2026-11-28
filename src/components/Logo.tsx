import Image from "next/image";

/**
 * Original udoso logo, solid purple #6900AD. Never recoloured or given a gradient.
 * Rendered at a fixed 170 × 44 box (aspect 1520:393), so Next serves 1x/2x files near display
 * size and the space is reserved before the image loads. alt="" because every place it is
 * used sits inside a link that already has an accessible label ("udoso home").
 */
export function Logo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/images/udoso-logo.png"
      alt=""
      width={170}
      height={44}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      className={`block h-[36px] w-[139px] lg:h-[44px] lg:w-[170px] ${className}`}
    />
  );
}
