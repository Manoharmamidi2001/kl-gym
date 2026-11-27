import Image from "next/image";

// Fills its (relative) parent. Renders a branded placeholder when src is null.
export default function Photo({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
}) {
  if (!src) {
    return (
      <div
        className={`photo-placeholder absolute inset-0 ${className}`}
        role="img"
        aria-label={`${alt} (photo to be added)`}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
