"use client";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`
        bg-[var(--card)] rounded-[var(--radius-lg)] border border-[var(--card-border)]
        shadow-[var(--shadow)] p-5
        ${className}
      `}
    >
      {children}
    </div>
  );
}
