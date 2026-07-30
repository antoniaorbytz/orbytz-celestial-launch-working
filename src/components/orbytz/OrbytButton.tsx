import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export const orbytButton = cva(
  "relative inline-flex items-center justify-center gap-2 rounded-full font-sans text-[0.78rem] tracking-[0.22em] uppercase transition-all duration-500 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-[image:var(--gradient-gold)] text-primary-foreground shadow-[var(--shadow-glow)] hover:brightness-110 hover:shadow-[0_0_100px_-16px_oklch(0.83_0.11_85/0.6)]",
        outline:
          "border border-gold/40 text-cream hover:border-gold hover:bg-gold/10",
        ghost: "text-cream/80 hover:text-gold",
      },
      size: {
        sm: "h-10 px-5",
        md: "h-12 px-7",
        lg: "h-14 px-9",
      },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);

type Props = VariantProps<typeof orbytButton>;

export function OrbytButton({
  className,
  variant,
  size,
  ...props
}: ComponentPropsWithoutRef<"button"> & Props) {
  return <button className={cn(orbytButton({ variant, size }), className)} {...props} />;
}

export function OrbytLink({
  className,
  variant,
  size,
  ...props
}: ComponentPropsWithoutRef<"a"> & Props) {
  return <a className={cn(orbytButton({ variant, size }), className)} {...props} />;
}