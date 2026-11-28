import Image from "next/image";

/** Original udoso logo. `light` uses the white version (same shape) for dark backgrounds. */
export function Logo({ light = false, className = "h-9 w-auto" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/images/udoso-logo-white.png" : "/images/udoso-logo.png"}
      alt="udoso logo"
      width={1520}
      height={393}
      className={className}
      priority={!light}
    />
  );
}
