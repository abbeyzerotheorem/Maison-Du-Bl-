import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex min-h-8 items-center rounded-full border border-[#1E1B18]/10 bg-[#FAF8F5]/85 px-3 py-1 text-xs font-semibold text-[#1E1B18]",
        className
      )}
      {...props}
    />
  );
}
