import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/50 disabled:pointer-events-none disabled:opacity-50 leading-none",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-orange text-white [box-shadow:0_10px_24px_-10px_rgba(242,97,33,0.6)] hover:bg-brand-orange-dark hover:-translate-y-px",
        secondary:
          "bg-brand-green text-white [box-shadow:0_10px_24px_-10px_rgba(21,168,98,0.55)] hover:bg-brand-green-dark hover:-translate-y-px",
        ghost:
          "bg-white text-ink border border-[#E6E1D9] hover:border-[#cfc8bd]",
        outline:
          "border border-ink/20 text-ink hover:bg-ink/5",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-5 text-[15px]",
        lg: "h-13 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
