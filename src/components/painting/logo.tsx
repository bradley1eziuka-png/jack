import { cn } from "@/lib/utils";
import { BUSINESS_LEGAL_NAME, LOGO } from "@/lib/site-config";

// Corridor Customs horizontal wordmark (transparent PNG, 1054 × 250).
// `onDark` swaps in the white version for dark backgrounds.
export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const src = (onDark ? LOGO.onDark : LOGO.src) || LOGO.src;
  return (
    <img
      src={src}
      alt={LOGO.alt || BUSINESS_LEGAL_NAME}
      width={1054}
      height={250}
      className={cn("h-9 w-auto shrink-0 object-contain", className)}
    />
  );
}
