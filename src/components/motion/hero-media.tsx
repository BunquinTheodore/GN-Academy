import Image from "next/image";

/**
 * The hero photo: the GN Academy community at the Startup Zone event. Shown at
 * every width, above the fold on desktop, so it loads eagerly.
 */
export function HeroMedia({ className }: { className?: string }) {
  return (
    <Image
      src="/landing/hero-loop-poster.jpg"
      alt="GN Academy community and mentors at a startup event."
      fill
      sizes="(min-width: 1024px) 28rem, (min-width: 768px) 42vw, (min-width: 640px) 36rem, 100vw"
      priority
      className={className}
    />
  );
}
