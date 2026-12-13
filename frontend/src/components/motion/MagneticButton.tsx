"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  dataCursor?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  dataCursor,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = usePrefersReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    setOffset({ x: relX, y: relY });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0 ? "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" : "none",
  };

  if (href) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className="inline-block"
      >
        <Link
          href={href}
          onClick={onClick}
          data-cursor={dataCursor}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </Link>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className="inline-block"
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        data-cursor={dataCursor}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </button>
    </div>
  );
}
