import Image from "next/image";

/** Original udoso logo, solid purple #6900AD. Never recoloured or given a gradient. */
export function Logo({ className = "h-9 w-auto", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/images/udoso-logo.png"
      alt="udoso logo"
      width={1520}
      height={393}
      className={className}
      priority={priority}
    />
  );
}
