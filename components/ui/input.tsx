import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "min-h-12 w-full rounded-2xl border border-[#1E1B18]/14 bg-white px-4 text-sm text-[#1E1B18] outline-none transition placeholder:text-[#1E1B18]/45 focus:border-[#5E695C] focus:ring-2 focus:ring-[#5E695C]/20",
        className
      )}
      {...props}
    />
  )
);

Input.displayName = "Input";
