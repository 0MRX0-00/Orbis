import React from "react";
import Link, { type LinkProps } from "next/link";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type LinkButtonProps = BaseButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "className" | "children"> &
  LinkProps & {
    href: string;
  };

type NativeButtonProps = BaseButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--ink-primary)] text-[var(--bg-canvas)] border border-[var(--ink-primary)] hover:bg-[var(--accent-vermilion)] hover:border-[var(--accent-vermilion)] hover:text-white",
  secondary:
    "bg-transparent text-[var(--ink-primary)] border border-[var(--border-light)] hover:border-[var(--ink-primary)] hover:bg-[var(--bg-surface)]",
  ghost:
    "bg-transparent text-[var(--ink-primary)] border border-transparent hover:text-[var(--accent-vermilion-text)] underline-offset-4 hover:underline px-0",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs tracking-[0.04em]",
  md: "h-11 px-6 text-sm tracking-[0.02em]",
  lg: "h-12 px-7 text-sm tracking-[0.02em]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--accent-vermilion)] focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";

  const ghostSizeAdjust = variant === "ghost" ? "h-auto px-1 py-1 text-sm" : SIZE_CLASSES[size];
  const combinedClassName = `${baseClasses} ${VARIANT_CLASSES[variant]} ${ghostSizeAdjust} ${className}`.trim();

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<LinkButtonProps, keyof BaseButtonProps>;
    return (
      <Link href={href} className={combinedClassName} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof BaseButtonProps>;
  return (
    <button
      type={buttonRest.type ?? "button"}
      className={combinedClassName}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
