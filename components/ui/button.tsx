import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] disabled:pointer-events-none disabled:opacity-50 motion-safe:active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-[#1E1B18] text-[#FAF8F5] shadow-[0_18px_40px_rgba(30,27,24,0.18)] hover:bg-[#332D27]",
        honey: "bg-[#D4A373] text-[#1E1B18] shadow-[0_18px_40px_rgba(120,77,32,0.18)] hover:bg-[#C99360]",
        outline: "border border-[#1E1B18]/20 bg-[#FAF8F5]/80 text-[#1E1B18] hover:bg-[#E6DFD3]",
        ghost: "text-[#1E1B18] hover:bg-[#E6DFD3]"
      },
      size: {
        default: "h-12",
        lg: "h-14 px-7 text-base",
        icon: "h-12 w-12 p-0"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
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

    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
