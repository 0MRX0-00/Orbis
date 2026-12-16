import React from "react";

export interface OrbisMarkProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 22, text: "text-base" },
  md: { icon: 28, text: "text-xl" },
  lg: { icon: 36, text: "text-2xl" },
} as const;

/**
 * "The Eccentric Aperture" — split geometric O with two slightly offset
 * precision-cut arcs framing a solid #D94826 orbital dot.
 */
export function OrbisMark({
  variant = "dark",
  showWordmark = true,
  size = "md",
  className = "",
}: OrbisMarkProps) {
  const { icon, text } = SIZE_MAP[size];
  const strokeColor = variant === "dark" ? "#111110" : "#F4F1EA";
  const textColor = variant === "dark" ? "text-[#111110]" : "text-[#F4F1EA]";

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label={showWordmark ? undefined : "ORBiS"}
    >
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={showWordmark ? "true" : undefined}
        role={showWordmark ? undefined : "img"}
        className="shrink-0"
      >
        {!showWordmark && <title>ORBiS</title>}
        {/* Upper-left precision-cut arc, slightly offset */}
        <path
          d="M 8.5 23.5 A 11.5 11.5 0 0 1 24.2 8.2"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Lower-right precision-cut arc, slightly offset */}
        <path
          d="M 27.5 12.5 A 11.5 11.5 0 0 1 11.8 27.8"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="square"
        />
        {/* Solid Vermilion orbital dot */}
        <circle cx="19.5" cy="16.5" r="3.2" fill="#D94826" />
      </svg>

      {showWordmark && (
        <span
          className={`font-sans font-semibold tracking-[-0.03em] leading-none ${text} ${textColor}`}
        >
          ORB<span className="font-serif italic font-normal">i</span>S
        </span>
      )}
    </span>
  );
}
