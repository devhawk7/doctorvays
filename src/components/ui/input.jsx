import { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

const Input = forwardRef(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={twMerge("w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-obsidian outline-none transition-colors placeholder:text-obsidian/40 focus:border-navy focus:ring-1 focus:ring-navy/10", className)}
    {...props}
  />
));

Input.displayName = "Input";
export { Input };
