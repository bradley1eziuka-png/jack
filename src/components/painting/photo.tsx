import { cn } from "@/lib/utils";
import type { Photo } from "@/lib/photos";

// Responsive <img> for an optimized project photo. Width/height are always set
// so the browser reserves space before the image loads (no layout shift).
export function PhotoImg({
  photo,
  sizes,
  className,
  eager = false,
  alt,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  eager?: boolean;
  alt?: string;
}) {
  return (
    <img
      src={photo.src}
      srcSet={`${photo.srcSm} ${photo.widthSm}w, ${photo.src} ${photo.width}w`}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt ?? photo.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
      style={photo.position ? { objectPosition: photo.position } : undefined}
      className={cn(className)}
    />
  );
}
