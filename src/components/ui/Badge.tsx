import React from "react";

export type BadgeVariant = "default" | "concept" | "vermilion" | "pine" | "dark";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--bg-surface)] text-[var(--ink-primary)] border-[var(--border-light)]",
  concept:
    "bg-transparent text-[var(--ink-muted)] border-[var(--border-light)]",
  vermilion:
    "bg-[var(--accent-vermilion)]/10 text-[var(--accent-vermilion-text)] border-[var(--accent-vermilion)]/30",
  pine:
    "bg-[var(--accent-pine)]/10 text-[var(--accent-pine)] border-[var(--accent-pine)]/30",
  dark:
    "bg-[var(--bg-dark-surface)] text-[var(--bg-canvas)] border-[var(--border-dark)]",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] leading-tight whitespace-nowrap ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
