"use client";

import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[var(--foreground)] mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <span className="absolute inset-y-0 start-0 flex items-center ps-4 text-[var(--muted)]">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            className={`
              w-full px-4 py-3.5 text-base rounded-[var(--radius)]
              border border-[var(--card-border)] bg-[var(--card)]
              placeholder:text-[var(--muted)]
              focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent
              transition-all
              ${icon ? "ps-12" : ""}
              ${error ? "border-[var(--danger)]" : ""}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-sm text-[var(--danger)]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
