"use client";

import type { ButtonHTMLAttributes } from "react";
import { useFormStatus } from "react-dom";
import Spinner from "./spinner";

type ButtonVariant = "primary" | "secondary" | "white";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Force the spinner/disabled state. If omitted, a submit button
   * inside a form falls back to that form's own pending status
   * (useFormStatus), so most submit buttons need nothing extra.
   */
  loading?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,color,transform,box-shadow] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-ink-soft",
  secondary: "bg-brand text-white hover:bg-forest",
  white:
    "bg-white text-ink ring-1 ring-line ring-inset hover:bg-sand"
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base"
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  loading,
  disabled,
  ...props
}: ButtonProps) {
  const { pending } = useFormStatus();
  const isLoading = loading ?? (type === "submit" && pending);

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={[base, variantClasses[variant], sizeClasses[size], className].join(" ")}
      {...props}>
      {isLoading && <Spinner className="size-4 shrink-0" />}
      {children}
    </button>
  );
}
