import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, success, hint, id, className, ...props }, ref) => {
    const textareaId = id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    const describedBy = error
      ? `${textareaId}-error`
      : success
      ? `${textareaId}-success`
      : hint
      ? `${textareaId}-hint`
      : undefined;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className="text-label font-medium text-text">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(
            "w-full rounded-md border bg-surface px-3 py-2 text-body text-text transition-colors duration-fast ease-out",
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
          <p id={`${textareaId}-error`} className="text-caption text-error" role="alert">
            {error}
          </p>
        )}
        {!error && success && (
          <p id={`${textareaId}-success`} className="text-caption text-success">
            {success}
          </p>
        )}
        {!error && !success && hint && (
          <p id={`${textareaId}-hint`} className="text-caption text-secondary-text">
            {hint}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
