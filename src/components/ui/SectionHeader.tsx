import React from "react";

export interface SectionHeaderProps {
  index?: string;
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  const eyebrowColor = isDark ? "text-[var(--ink-dark-muted)]" : "text-[var(--ink-muted)]";
  const titleColor = isDark ? "text-[var(--bg-canvas)]" : "text-[var(--ink-primary)]";
  const descColor = isDark ? "text-[var(--ink-dark-muted)]" : "text-[var(--ink-muted)]";

  return (
    <div
      className={`flex flex-col gap-3 ${
        isCentered ? "items-center text-center mx-auto max-w-2xl" : "items-start max-w-3xl"
      } ${className}`}
    >
      {(index || label) && (
        <div
          className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] ${eyebrowColor}`}
        >
          {index && (
            <span className="text-[var(--accent-vermilion)]" aria-hidden="true">
              [{index}]
            </span>
          )}
          {label && <span>{label}</span>}
        </div>
      )}

      <h2
        className={`font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.12] ${titleColor}`}
      >
        {title}
      </h2>

      {description && (
        <p className={`text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
