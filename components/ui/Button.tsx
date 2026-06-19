import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    as?: "button";
    href?: never;
  };

type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    as: "a";
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const styles: Record<Variant, string> = {
  primary:
    "bg-flame text-ink-900 font-semibold hover:bg-flame-500 shadow-[0_8px_30px_-8px_rgba(255,90,31,0.6)]",
  secondary:
    "border border-line bg-white/[0.04] text-mist-strong hover:bg-white/[0.08]",
  ghost: "text-mist hover:text-mist-strong",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-[3.25rem] px-7 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    const cls = cn(
      "inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900",
      styles[variant],
      sizes[size],
      className
    );

    if (props.as === "a") {
      const { as: _as, href, ...rest } = props;
      return (
        <a href={href} className={cls} {...rest}>
          {children}
        </a>
      );
    }

    const { as: _as, ...rest } = props;
    return (
      <button ref={ref} className={cls} {...rest}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
