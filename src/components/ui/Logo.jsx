import Image from "next/image";
import { images, site } from "@/data/gymData";

// Uses the real logo when images.logo is set. Otherwise a TEMPORARY wordmark.
export default function Logo({ className = "" }) {
  if (images.logo) {
    return (
      <Image
        src={images.logo}
        alt={`${site.name} logo`}
        width={160}
        height={48}
        className={`h-10 w-auto ${className}`}
        priority
      />
    );
  }
  return (
    <span
      className={`font-display text-2xl leading-none tracking-wider text-white ${className}`}
    >
      KL <span className="text-gold">FITNESS</span>
    </span>
  );
}
