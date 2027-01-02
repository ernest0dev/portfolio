import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1 text-mint underline-offset-4 transition-colors duration-fast ease-out",
          "hover:text-mint/80 hover:underline",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm",
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }
);
TextLink.displayName = "TextLink";
