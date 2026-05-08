import * as React from "react";
import { cn } from "@/src/lib/utils";
import { Link } from "react-router-dom";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "dark" | "light" | "ghost";
  asChild?: boolean;
  to?: string;
  href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild = false, to, href, children, ...props }, ref) => {
    
    const baseClass = "inline-flex items-center justify-center h-12 px-7 rounded-full font-bold text-[15px] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "bg-bg-dark text-text-light border border-bg-dark hover:bg-primary hover:border-primary hover:-translate-y-0.5",
      secondary: "bg-transparent text-text-main border border-bg-dark hover:bg-bg-dark hover:text-text-light hover:-translate-y-0.5",
      dark: "bg-bg-dark text-text-light border border-bg-dark hover:bg-primary hover:border-primary hover:-translate-y-0.5",
      light: "bg-bg-card text-text-main border border-bg-card hover:bg-accent-warm hover:border-accent-warm hover:text-text-main hover:-translate-y-0.5",
      ghost: "bg-transparent text-text-main hover:underline decoration-1 underline-offset-4 font-semibold"
    };

    const combinedClasses = cn(baseClass, variants[variant], className);

    if (to) {
      return (
        <Link to={to} className={combinedClasses}>
          {children}
        </Link>
      );
    }

    if (href) {
      return (
        <a href={href} className={combinedClasses} rel="noopener noreferrer" target="_blank">
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={combinedClasses} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
