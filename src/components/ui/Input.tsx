import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, success, hint, id, className, ...props }, ref) => {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    const describedBy = error
      ? `${inputId}-error`
      : success
      ? `${inputId}-success`
      : hint
      ? `${inputId}-hint`
      : undefined;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-label font-medium text-text">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(
            "h-11 w-full rounded-md border bg-surface px-3 text-body text-text transition-colors duration-fast ease-out",
            "placeholder:text-secondary-text",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:border-mint",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-error focus-visible:ring-error",
            success && "border-success focus-visible:ring-success",
            !error && !success && "border-border",
            className
          )}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-caption text-error" role="alert">
            {error}
          </p>
        )}
        {!error && success && (
          <p id={`${inputId}-success`} className="text-caption text-success">
            {success}
          </p>
        )}
        {!error && !success && hint && (
          <p id={`${inputId}-hint`} className="text-caption text-secondary-text">
            {hint}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";
