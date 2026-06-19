import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, id, className, ...props }, ref) => {
    return (
      <label htmlFor={id} className="block">
        {label && (
          <span className="mb-2 block text-sm font-medium text-mist-strong">
            {label}
          </span>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "h-11 w-full rounded-xl border border-line bg-white/[0.03] px-4 text-sm text-mist-strong placeholder:text-mist/60 transition-colors focus-visible:border-flame/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame/30",
            className
          )}
          {...props}
        />
      </label>
    );
  }
);
Input.displayName = "Input";
