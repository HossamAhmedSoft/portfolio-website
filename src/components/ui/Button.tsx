import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "filter";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: "default" | "compact" | "icon";
  className?: string;
}

/** Shared appearance for native buttons and links; their semantics stay native. */
export function buttonClassName({
  variant = "secondary",
  size = "default",
  className = "",
}: ButtonStyleOptions = {}) {
  return ["obs-control", `obs-control--${variant}`, `obs-control--${size}`, className]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = ComponentProps<"button"> & ButtonStyleOptions & {
  loading?: boolean;
};

export function Button({
  variant,
  size,
  className,
  type = "button",
  disabled,
  loading = false,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || props["aria-busy"] || undefined}
      className={buttonClassName({ variant, size, className })}
    >
      {loading && <span className="obs-control-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
