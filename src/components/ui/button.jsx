import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const buttonStyles = cva(
  "inline-flex items-center justify-center rounded-xl border border-transparent px-4 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-white hover:bg-navy",
        outline: "bg-transparent text-navy border-border hover:bg-slate-100",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const Button = forwardRef(({ className, variant, ...props }, ref) => (
  <button ref={ref} className={twMerge(buttonStyles({ variant }), className)} {...props} />
));

Button.displayName = "Button";
export { Button };
