import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// Shared conversion-focused button styles.
export const ctaButton = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold tracking-tight transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Brand olive — primary action on light surfaces.
        solid:
          "bg-brand text-brand-foreground shadow-md hover:bg-primary hover:-translate-y-0.5 hover:shadow-lg",
        // Warm off-white — primary action on dark surfaces (hero, final CTA).
        white:
          "bg-background text-primary shadow-md hover:bg-white hover:-translate-y-0.5 hover:shadow-lg",
        // Light outline — secondary action on dark surfaces.
        outlineLight:
          "border border-white/40 bg-white/5 text-white backdrop-blur-sm hover:border-white/70 hover:bg-white/10",
        // Dark outline — secondary action on light surfaces.
        outline:
          "border border-brand/40 bg-transparent text-brand hover:border-brand hover:bg-brand/5",
      },
      size: {
        sm: "h-10 px-5 text-sm",
        md: "h-12 px-6 text-[0.95rem]",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "solid", size: "md" },
  },
);

type CtaButtonProps = ComponentProps<"a"> & VariantProps<typeof ctaButton>;

export function CtaButton({ className, variant, size, ...props }: CtaButtonProps) {
  return <a className={cn(ctaButton({ variant, size }), className)} {...props} />;
}
